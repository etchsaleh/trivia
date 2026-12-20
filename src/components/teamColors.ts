/** Team colours: index matches team order. */
export const TEAM_COLORS = ['var(--team-1)', 'var(--team-2)', 'var(--team-3)', 'var(--team-4)']
export const teamColor = (i: number) => TEAM_COLORS[i % TEAM_COLORS.length]
export const teamStyle = (i: number) => ({ ['--team' as string]: teamColor(i) }) as React.CSSProperties
