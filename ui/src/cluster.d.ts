export const POINT_COUNT: number
export const SEED: number
export function makePoints(n: number, seed?: number): Float64Array
export function slicePoints(points: Float64Array, n: number): Float64Array
export type Cluster = { x: number; y: number; count: number }
export function clusterPairwise(
  points: Float64Array,
  radius: number,
  budgetMs?: number,
  now?: () => number,
): {
  ms: number
  comparisons: number
  aborted: boolean
  clusters: Cluster[] | null
  clusterCount: number | null
}
export function buildGrid(
  points: Float64Array,
  cell: number,
  now?: () => number,
): { ms: number; clusters: Cluster[]; cell: number; assignments: number }
export function queryGrid(
  clusters: Cluster[],
  view: { x0: number; y0: number; x1: number; y1: number },
): Cluster[]
