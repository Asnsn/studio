import { StatusChart } from '@/components/dashboard/status-chart';
import { FailurePrediction } from '@/components/dashboard/failure-prediction';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { OverviewCards } from '@/components/dashboard/overview-cards';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <OverviewCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StatusChart />
        </div>
        <div className="lg:col-span-1">
          <FailurePrediction />
        </div>
      </div>
      <RecentActivity />
    </div>
  );
}
