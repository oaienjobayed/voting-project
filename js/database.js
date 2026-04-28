// ═══════════════════════════════════════════════════════
//  database.js — localStorage-backed data layer
//  Digital Voting System · PUCian Teammates
// ═══════════════════════════════════════════════════════

const WARDS = {
  ward03: { label: 'Ward-03: Panchlaish',  color: 'var(--blue)',  barClass: 'result-bar-blue',  badgeClass: 'ward-03' },
  ward32: { label: 'Ward-32: Andarkilla',  color: 'var(--green)', barClass: 'result-bar-green', badgeClass: 'ward-32' },
  ward21: { label: 'Ward-21: Jamalkhan',   color: 'var(--gold)',  barClass: 'result-bar-gold',  badgeClass: 'ward-21' },
};

const DEFAULT_CANDIDATES = [
  // Ward 03 – Panchlaish
  { id: 1, name: 'Candidate Alpha',   party: 'Progressive Alliance',     ward: 'ward03', age: 48, bio: 'A veteran community leader with 15 years of service in Panchlaish. Former councilor, known for infrastructure development and clean water initiatives.', promises: ['Expand road network in Panchlaish', 'Install 200+ streetlights', 'Build new community health center', 'Youth employment program'] },
  { id: 2, name: 'Candidate Beta',    party: 'National Democratic Front', ward: 'ward03', age: 41, bio: 'Educator turned politician. Founder of three schools in Panchlaish, passionate about digital literacy for all ages.', promises: ['Free tuition for underprivileged kids', 'Digital literacy centers', 'Green park development', 'Transparent budget reporting'] },
  { id: 3, name: 'Candidate Gamma',   party: "People's United Party",    ward: 'ward03', age: 55, bio: 'Businessman and philanthropist, known for funding flood relief in 2024. Bringing private-sector efficiency to public governance.', promises: ['Flood drainage overhaul', 'Small business grants', 'Women empowerment initiative', 'CCTV safety network'] },
  // Ward 32 – Andarkilla
  { id: 4, name: 'Candidate Delta',   party: 'Progressive Alliance',     ward: 'ward32', age: 44, bio: 'Heritage conservation advocate and civil engineer. Has overseen five major road projects in Andarkilla over the past decade.', promises: ['Heritage building restoration', 'Market renovation project', 'Clean street drive', 'Public WiFi zones'] },
  { id: 5, name: 'Candidate Epsilon', party: 'National Democratic Front', ward: 'ward32', age: 38, bio: 'Lawyer and rights activist. Champion of the marginalized communities in Andarkilla. Known for pro-bono legal aid services.', promises: ['Legal aid center for residents', 'Anti-corruption hotline', 'Bridge repair project', 'Night shelter for homeless'] },
  { id: 6, name: 'Candidate Zeta',    party: "People's United Party",    ward: 'ward32', age: 52, bio: 'Former ward commissioner with deep roots in Andarkilla. Leads water and sanitation improvement projects across the ward.', promises: ['Safe drinking water for all', 'Garbage collection 2x daily', 'New public toilets', 'River bank beautification'] },
  // Ward 21 – Jamalkhan
  { id: 7, name: 'Candidate Eta',     party: 'Progressive Alliance',     ward: 'ward21', age: 46, bio: 'Urban planner and architect. Designed the Jamalkhan community park. Advocates for modern, livable city infrastructure.', promises: ['Modern community park expansion', 'Cycle lane network', 'Smart lighting system', 'Rooftop garden project'] },
  { id: 8, name: 'Candidate Theta',   party: 'National Democratic Front', ward: 'ward21', age: 43, bio: 'Doctor and public health expert. Runs a free clinic in Jamalkhan. Focused on affordable healthcare and clean environment.', promises: ['Free primary healthcare clinic', 'Air quality monitoring', 'School lunch program', 'Senior citizen support center'] },
  { id: 9, name: 'Candidate Iota',    party: "People's United Party",    ward: 'ward21', age: 50, bio: 'Entrepreneur and former city official. Jamalkhan native with 20 years of community service. Focus on economic growth.', promises: ['IT job incubator for youth', 'Tax relief for small traders', 'Street food zone development', 'Festival & cultural events'] },
];

const DEFAULT_NOTICES = [
  { title: 'Voter Registration Now Open',           date: '2026-04-01' },
  { title: 'Voting Day: April 10, 2026',            date: '2026-04-03' },
  { title: 'Candidates List Finalized',             date: '2026-04-05' },
  { title: 'Results Will Be Announced Live',        date: '2026-04-07' },
  { title: 'All three wards are active for voting', date: '2026-04-08' },
];

// ── DB Helpers ──
function db_getCandidates()    { const d = localStorage.getItem('dvCands_v3'); return d ? JSON.parse(d) : [...DEFAULT_CANDIDATES]; }
function db_saveCandidates(c)  { localStorage.setItem('dvCands_v3', JSON.stringify(c)); }
function db_getVotes()         { return JSON.parse(localStorage.getItem('dvVotes_v3') || '{}'); }
function db_saveVotes(v)       { localStorage.setItem('dvVotes_v3', JSON.stringify(v)); }
function db_getVotedUsers()    { return JSON.parse(localStorage.getItem('dvVotedUsers_v3') || '{}'); }
function db_saveVotedUsers(vu) { localStorage.setItem('dvVotedUsers_v3', JSON.stringify(vu)); }
function db_getUsers()         { return JSON.parse(localStorage.getItem('dvUsers_v3') || '[]'); }
function db_saveUsers(u)       { localStorage.setItem('dvUsers_v3', JSON.stringify(u)); }
function db_getNotices()       { const d = localStorage.getItem('dvNotices_v3'); return d ? JSON.parse(d) : [...DEFAULT_NOTICES]; }
function db_saveNotices(n)     { localStorage.setItem('dvNotices_v3', JSON.stringify(n)); }
function db_isResultPublished(){ return localStorage.getItem('dvResultPublished_v3') === 'true'; }
function db_publishResult()    { localStorage.setItem('dvResultPublished_v3', 'true'); }
