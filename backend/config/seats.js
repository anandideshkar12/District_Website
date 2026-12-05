// Single source of truth for seat rules and pricing (the browser receives SEAT_PRICING via /api/bootstrap).
const SEAT_PRICING = { P: 300, other: 170 };          // Row P = Premium Recliner, all other rows = Gold
const ROW_MAX = { P: 19, N: 17, M: 17, L: 17 };       // seats per row, matches the seat map in the UI
const BASE_OCCUPIED = ['P-16', 'P-15', 'M-15', 'M-14', 'L-5', 'L-4', 'N-12', 'L-12'];
const MAX_SEATS_PER_BOOKING = 10;

function isValidSeat(id) {
  const m = /^([A-Z])-(\d{1,2})$/.exec(id);
  if (!m) return false;
  const max = ROW_MAX[m[1]];
  const n = Number(m[2]);
  return Boolean(max) && n >= 1 && n <= max;
}
const seatPrice = (id) => (id.split('-')[0] === 'P' ? SEAT_PRICING.P : SEAT_PRICING.other);

module.exports = { SEAT_PRICING, ROW_MAX, BASE_OCCUPIED, MAX_SEATS_PER_BOOKING, isValidSeat, seatPrice };
