import { Scatter } from 'recharts';
import { GROUP_COLORS, DELAM_GROUPS } from '../constants';

/**
 * Renders Scatter components for each chemical group.
 * Used by TAS, Delamination, and Harker plots.
 *
 * @param {Object} groupedData - { groupName: [samples...] }
 * @param {string} xKey - data key for X axis
 * @param {string} yKey - data key for Y axis
 * @param {boolean} highlightDelam - dim non-delamination groups
 */
export function renderScatterGroups(groupedData, xKey, yKey, highlightDelam) {
  return Object.entries(groupedData).map(([grp, data]) => {
    const valid = data.filter(d => d[xKey] != null && d[yKey] != null);
    if (!valid.length) return null;
    const isDelam = DELAM_GROUPS.has(grp);

    return (
      <Scatter
        key={grp}
        name={grp}
        data={valid}
        fill={GROUP_COLORS[grp] || '#94a3b8'}
        fillOpacity={highlightDelam && !isDelam ? 0.25 : 0.75}
        stroke={highlightDelam && isDelam ? '#fff' : 'none'}
        strokeWidth={highlightDelam && isDelam ? 1.5 : 0}
        r={highlightDelam && isDelam ? 5 : 3.5}
      />
    );
  });
}
