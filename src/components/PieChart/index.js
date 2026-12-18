import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from 'recharts'

import './index.css'

const COLORS = ['#18ed66', '#e31a1a', '#f59e0b']

const renderCustomLabel = ({value}) => (value > 0 ? value : '')

const PieChart = props => {
  const {data} = props

  return (
    <div className="pie-chart-container">
      <h1 className="statistics-heading">Match Statistics</h1>
      <div className="pie-chart-card">
        <div className="pie-chart-wrapper">
          <RechartsPieChart width={300} height={280}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="46%"
              outerRadius={80}
              innerRadius={38}
              paddingAngle={2}
              label={renderCustomLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#ffffff',
                fontFamily: 'Bree Serif',
              }}
              itemStyle={{color: '#ffffff'}}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{
                fontFamily: 'Bree Serif',
                fontSize: '14px',
                color: '#ffffff',
              }}
            />
          </RechartsPieChart>
        </div>
        <ul
          className="stats-summary-list"
          aria-label="Match statistics summary"
        >
          {data.map((item, index) => (
            <li key={item.name} className="stats-summary-item">
              <div className="stats-label-container">
                <span
                  className="stats-dot"
                  style={{backgroundColor: COLORS[index % COLORS.length]}}
                />
                <span className="stats-label">{item.name}</span>
              </div>
              <span className="stats-value">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default PieChart
