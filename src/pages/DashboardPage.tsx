import AppLayout from '../layouts/AppLayout'
import PreviewNotice from '../components/ui/PreviewNotice'
import ProgressBar from '../components/ui/ProgressBar'
import StatCard from '../components/dashboard/StatCard'
import { sampleAchievements, sampleChallenges, samplePlayer } from '../data/samplePlayer'
import { getLevelProgress } from '../utils/levels'

export default function DashboardPage() {
  const player = samplePlayer
  const { level, xpIntoLevel, xpForNextLevel } = getLevelProgress(player.xp)

  return (
    <AppLayout>
      <div className="space-y-6">
        <PreviewNotice>
          This dashboard shows sample data. Your real progress will appear after Supabase is connected in Phase 4.
        </PreviewNotice>

        {/* Profile */}
        <section className="flex flex-col items-center gap-5 rounded-3xl bg-white p-6 text-center shadow-lg sm:flex-row sm:text-left">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-kasavu-300 text-5xl shadow-inner">
            {player.avatar}
          </div>
          <div className="w-full">
            <p className="text-sm font-extrabold uppercase tracking-wide text-ink/60">Welcome back</p>
            <h1 className="text-3xl font-extrabold text-backwater-900 sm:text-4xl">{player.username}</h1>
            <p className="mt-1 font-bold text-backwater-700">Level {level} Explorer</p>
            <div className="mt-3">
              <ProgressBar value={xpIntoLevel} max={xpForNextLevel} label="Progress to next level" />
              <p className="mt-1 text-sm font-bold text-ink/70">
                {xpIntoLevel} / {xpForNextLevel} XP to level {level + 1}
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Your stats">
          <StatCard icon="⭐" label="Total XP" value={player.xp.toLocaleString()} />
          <StatCard icon="🎖️" label="Level" value={String(level)} />
          <StatCard icon="🪙" label="Coins" value={player.coins.toLocaleString()} />
          <StatCard
            icon="🎮"
            label="Games done"
            value={`${player.gamesCompleted} / ${player.totalGames}`}
          />
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Daily challenges */}
          <section className="rounded-3xl bg-white p-6 shadow-lg">
            <h2 className="text-2xl font-extrabold text-backwater-900">Daily challenges</h2>
            <ul className="mt-4 space-y-4">
              {sampleChallenges.map((challenge) => {
                const done = challenge.progress >= challenge.goal
                return (
                  <li key={challenge.id} className="rounded-2xl bg-backwater-50 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-extrabold text-backwater-900">
                        {done ? '✅ ' : ''}
                        {challenge.title}
                      </p>
                      <span className="shrink-0 rounded-full bg-kasavu-300 px-3 py-1 text-sm font-extrabold text-kasavu-700">
                        +{challenge.rewardXp} XP
                      </span>
                    </div>
                    <div className="mt-3">
                      <ProgressBar
                        value={challenge.progress}
                        max={challenge.goal}
                        label={challenge.title}
                        colorClass={done ? 'bg-palm-500' : 'bg-backwater-500'}
                      />
                      <p className="mt-1 text-sm font-bold text-ink/70">
                        {Math.min(challenge.progress, challenge.goal)} / {challenge.goal}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Recent achievements */}
          <section className="rounded-3xl bg-white p-6 shadow-lg">
            <h2 className="text-2xl font-extrabold text-backwater-900">Recent achievements</h2>
            <ul className="mt-4 space-y-3">
              {sampleAchievements.map((achievement) => (
                <li key={achievement.id} className="flex items-center gap-4 rounded-2xl bg-backwater-50 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-kasavu-300 text-2xl">
                    {achievement.icon}
                  </div>
                  <div>
                    <p className="font-extrabold text-backwater-900">{achievement.title}</p>
                    <p className="text-sm font-semibold text-ink/70">{achievement.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
