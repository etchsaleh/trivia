/** Team colours: index matches team order. */
export const TEAM_COLORS = ['var(--madder)', 'var(--lagoon)', 'var(--palm)', 'var(--violet)']
export const teamColor = (i: number) => TEAM_COLORS[i % TEAM_COLORS.length]
export const teamStyle = (i: number) => ({ ['--team' as string]: teamColor(i) }) as React.CSSProperties
