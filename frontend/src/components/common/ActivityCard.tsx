import { Card, Space, Typography } from 'antd';
import { Activity } from '../../types/entities';
import { ACTIVITY_CATEGORY_TYPES } from '../../constants/activity';
import { formatCarbon, formatDate } from '../../utils/formatters';
import { CategoryBadge } from './CategoryBadge';

export function ActivityCard({ activity }: { activity: Activity }) {
  const isReduction = ACTIVITY_CATEGORY_TYPES[activity.category] === 'reduction';
  const carbonDisplay = isReduction
    ? `-${formatCarbon(Math.abs(Number(activity.carbonValue)))}`
    : formatCarbon(activity.carbonValue);

  return (
    <Card className={`activity-card ${isReduction ? 'activity-card-reduction' : ''}`} size="small">
      <Space direction="vertical" size={6} style={{ width: '100%' }}>
        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          <CategoryBadge category={activity.category} />
          <Typography.Text strong style={{ color: isReduction ? '#13c2c2' : undefined }}>
            {isReduction ? '减排 ' : ''}{carbonDisplay.replace('-', '')}
          </Typography.Text>
        </Space>
        <Typography.Text>{activity.subType} · {Number(activity.amount).toFixed(2)} {activity.unit}</Typography.Text>
        <div className="split-line">
          <span>{formatDate(activity.recordDate)}</span>
          <span>{activity.note || '无备注'}</span>
        </div>
      </Space>
    </Card>
  );
}

