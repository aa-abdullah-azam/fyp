import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { leaderboard } from "../data/mockData";

export default function Leaderboard() {
  const [period, setPeriod] = useState<'week' | 'month' | 'all'>('week');

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-warning text-white';
      case 2:
        return 'bg-gray-400 text-white';
      case 3:
        return 'bg-orange-400 text-white';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">This Week's Top Learners</h3>
          <div className="flex space-x-2">
            {(['week', 'month', 'all'] as const).map((p) => (
              <Button
                key={p}
                variant={period === p ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPeriod(p)}
                className={period === p ? 'btn-primary' : ''}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {leaderboard.map((entry) => (
            <div
              key={entry.user.id}
              className={`flex items-center space-x-4 p-4 border rounded-lg transition-colors ${
                entry.isCurrentUser
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${getRankBadgeColor(entry.rank)}`}>
                {entry.rank}
              </div>
              <img
                src={entry.user.avatar}
                alt={entry.user.username}
                className={`w-10 h-10 rounded-full ${
                  entry.isCurrentUser ? 'border-2 border-primary' : ''
                }`}
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  {entry.user.username}
                  {entry.isCurrentUser && ' (You)'}
                </h4>
                <p className="text-sm text-gray-600">
                  {entry.user.level.charAt(0).toUpperCase() + entry.user.level.slice(1)} Level
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{entry.points.toLocaleString()} pts</p>
                <p className="text-sm text-gray-500">{entry.streak}-day streak</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
