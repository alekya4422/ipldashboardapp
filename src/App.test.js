/* eslint-env jest */
import {render, screen, waitFor, within} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {MemoryRouter} from 'react-router-dom'
import {rest} from 'msw'
import {setupServer} from 'msw/node'

import App from './App'

const mockTeamsResponse = {
  teams: [
    {
      name: 'Kolkata Knight Riders',
      id: 'KKR',
      team_image_url:
        'https://assets.ccbp.in/frontend/react-js/kkr-logo-img.png',
    },
  ],
}

const mockTeamMatchesResponse = {
  team_banner_url: 'https://assets.ccbp.in/frontend/react-js/kkr-team-img.png',
  latest_match_details: {
    umpires: 'CB Gaffaney, VK Sharma',
    result: 'Kolkata Knight Riders Won by 7 wickets',
    man_of_the_match: 'Shubman Gill',
    id: '1216545',
    date: '2020-09-26',
    venue: 'At Sheikh Zayed Stadium, Abu Dhabi',
    competing_team: 'Sunrisers Hyderabad',
    competing_team_logo:
      'https://assets.ccbp.in/frontend/react-js/srh-logo-img.png',
    first_innings: 'Sunrisers Hyderabad',
    second_innings: 'Kolkata Knight Riders',
    match_status: 'Won',
  },
  recent_matches: [
    {
      umpires: 'RK Illingworth, K Srinivasan',
      result: 'Royal Challengers Bangalore Won by 82 runs',
      man_of_the_match: 'AB de Villiers',
      id: '1216540',
      date: '2020-10-12',
      venue: 'At Sharjah Cricket Stadium, Sharjah',
      competing_team: 'Royal Challengers Bangalore',
      competing_team_logo:
        'https://assets.ccbp.in/frontend/react-js/rcb-logo-img.png',
      first_innings: 'Royal Challengers Bangalore',
      second_innings: 'Kolkata Knight Riders',
      match_status: 'Lost',
    },
    {
      umpires: 'Nitin Menon, PR Reiffel',
      result: 'Kolkata Knight Riders Won by 60 runs',
      man_of_the_match: 'PJ Cummins',
      id: '1216530',
      date: '2020-11-01',
      venue: 'At Dubai International Cricket Stadium, Dubai',
      competing_team: 'Rajasthan Royals',
      competing_team_logo:
        'https://assets.ccbp.in/frontend/react-js/rr-logo-img.png',
      first_innings: 'Kolkata Knight Riders',
      second_innings: 'Rajasthan Royals',
      match_status: 'Won',
    },
    {
      umpires: 'CB Gaffaney, VK Sharma',
      result: 'Match Drawn',
      man_of_the_match: 'SP Narine',
      id: '1216526',
      date: '2020-10-16',
      venue: 'At Sheikh Zayed Stadium, Abu Dhabi',
      competing_team: 'Mumbai Indians',
      competing_team_logo:
        'https://assets.ccbp.in/frontend/react-js/mi-logo-img.png',
      first_innings: 'Kolkata Knight Riders',
      second_innings: 'Mumbai Indians',
      match_status: 'Draw',
    },
  ],
}

const server = setupServer(
  rest.get('https://apis.ccbp.in/ipl', (req, res, ctx) =>
    res(ctx.json(mockTeamsResponse)),
  ),
  rest.get('https://apis.ccbp.in/ipl/:id', (req, res, ctx) =>
    res(ctx.json(mockTeamMatchesResponse)),
  ),
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('TeamMatches enhancements', () => {
  test('renders Match Statistics Pie Chart with Won, Lost, and Drawn counts and Back button navigates to Home Route', async () => {
    render(
      <MemoryRouter initialEntries={['/team-matches/KKR']}>
        <App />
      </MemoryRouter>,
    )

    const backButton = await screen.findByRole('button', {name: /back/i})
    expect(backButton).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {name: /match statistics/i}),
    ).toBeInTheDocument()

    const summaryList = screen.getByRole('list', {
      name: /match statistics summary/i,
    })
    const summaryItems = within(summaryList).getAllByRole('listitem')
    expect(summaryItems).toHaveLength(3)
    expect(summaryItems[0]).toHaveTextContent('Won2')
    expect(summaryItems[1]).toHaveTextContent('Lost1')
    expect(summaryItems[2]).toHaveTextContent('Drawn1')

    expect(document.querySelector('.recharts-wrapper')).toBeInTheDocument()

    userEvent.click(backButton)

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {name: /ipl dashboard/i}),
      ).toBeInTheDocument()
    })
    expect(await screen.findByText('Kolkata Knight Riders')).toBeInTheDocument()
  })

  test('navigates from Home Route to Team Matches Route and back via Back button', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    const teamCard = await screen.findByText('Kolkata Knight Riders')
    userEvent.click(teamCard)

    const backButton = await screen.findByRole('button', {name: /back/i})
    expect(screen.getByAltText('team banner')).toBeInTheDocument()

    userEvent.click(backButton)

    expect(
      await screen.findByRole('heading', {name: /ipl dashboard/i}),
    ).toBeInTheDocument()
  })
})
