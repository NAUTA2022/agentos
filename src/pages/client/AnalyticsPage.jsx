import { motion } from 'framer-motion'
import { Line, Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Filler } from 'chart.js'
import toast from 'react-hot-toast'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import { Download, Sparkles } from 'lucide-react'
import { MOCK_REVENUE_CHART } from '@/lib/mockData'
import { useUIStore } from '@/stores/uiStore'

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Filler)

const CHART_OPTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, border: { display: false }, ticks: { color: '#A3A3A2', font: { size: 11 } } },
    y: { grid: { color: 'rgba(20,20,20,0.04)' }, border: { display: false }, ticks: { color: '#A3A3A2', font: { size: 11 } } },
  },
}

export default function AnalyticsPage() {
  const { openAICopilotWith } = useUIStore()

  const lineData = {
    labels: MOCK_REVENUE_CHART.labels,
    datasets: [
      { data: MOCK_REVENUE_CHART.sales, borderColor: '#FF5A1F', backgroundColor: 'rgba(255,90,31,0.06)', borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 0 },
      { data: MOCK_REVENUE_CHART.rentals.map(v => v * 5), borderColor: '#7C6CFF', backgroundColor: 'rgba(124,108,255,0.06)', borderWidth: 2, fill: true, tension: 0.4, pointRadius: 0 },
    ],
  }

  const donutData = {
    labels: ['Sales', 'Rentals', 'Management'],
    datasets: [{ data: [62, 28, 10], backgroundColor: ['#FF5A1F', '#7C6CFF', '#10B981'], borderWidth: 0, hoverOffset: 4 }],
  }

  const sourceData = {
    labels: ['Instagram', 'Referral', 'Website', 'LinkedIn', 'Facebook'],
    datasets: [{ data: [38, 28, 18, 12, 4], backgroundColor: 'rgba(255,90,31,0.8)', borderRadius: 8 }],
  }

  const handleExport = () => {
    toast.success('Analytics report exported! Check your downloads.')
  }

  const handleAIInsights = () => {
    openAICopilotWith('Analyze my marketing analytics and provide actionable insights. Which lead sources are performing best? What should I focus on to improve conversion rates? Identify any trends or anomalies in the revenue data.')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="Marketing Analytics"
        subtitle="Performance insights and lead attribution"
        actions={
          <>
            <Button variant="secondary" size="sm" icon={Sparkles} onClick={handleAIInsights}>AI Insights</Button>
            <Button variant="secondary" size="sm" icon={Download} onClick={handleExport}>Export</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <motion.div className="xl:col-span-2 bloki-card p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary flex-1">Revenue Trend</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary"/><span className="text-[12px] text-bloki-text-secondary">Sales</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-secondary"/><span className="text-[12px] text-bloki-text-secondary">Rentals</span></div>
            </div>
          </div>
          <div className="h-64"><Line data={lineData} options={CHART_OPTS} /></div>
        </motion.div>

        <motion.div className="bloki-card p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary mb-4">Revenue Mix</h2>
          <div className="h-48 flex items-center justify-center">
            <Doughnut data={donutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, cutout: '70%' }} />
          </div>
          <div className="space-y-2 mt-4">
            {[['Sales', '#FF5A1F', '62%'], ['Rentals', '#7C6CFF', '28%'], ['Management', '#10B981', '10%']].map(([l, c, v]) => (
              <div key={l} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: c }}/><span className="text-[13px] text-bloki-text-secondary">{l}</span></div>
                <span className="text-[13px] font-semibold text-bloki-text-primary">{v}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        <motion.div className="bloki-card p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary mb-4">Lead Sources</h2>
          <div className="h-48"><Bar data={sourceData} options={{ ...CHART_OPTS, indexAxis: 'y', plugins: { legend: { display: false } } }} /></div>
        </motion.div>

        <motion.div className="bloki-card p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold font-heading text-bloki-text-primary">Top Performers</h2>
            <button
              className="text-[12px] text-secondary font-medium flex items-center gap-1 hover:opacity-80 transition-opacity"
              onClick={() => openAICopilotWith('Analyze the performance of my agents and give me coaching suggestions for each one. Who should I invest more resources in and who needs support?')}
            >
              <Sparkles size={11} /> AI Analysis
            </button>
          </div>
          <div className="space-y-3">
            {[['Alejandro Reyes', 12, 4200000], ['Sofia Martinez', 9, 3100000], ['Carlos López', 7, 2800000], ['Ana Torres', 5, 1900000]].map(([name, deals, rev]) => (
              <div key={name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[11px] font-bold">{name.charAt(0)}</div>
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-bloki-text-primary">{name}</p>
                  <div className="mt-1 h-1.5 bg-bloki-bg rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(deals / 12) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[12px] font-semibold text-bloki-text-primary">{deals} deals</p>
                  <p className="text-[11px] text-bloki-text-tertiary">${(rev / 1000000).toFixed(1)}M</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
