export const CONFIG = {
  rapidApi: {
    key: '31894b8420mshc1e1d7cc012d16bp1ec2ffjsn97115ede1055',
    host: 'football-streaming-api-match-data.p.rapidapi.com',
    baseUrl: 'https://football-streaming-api-match-data.p.rapidapi.com',
    liveStreamHost: 'football-live-streaming-api.p.rapidapi.com',
    liveStreamUrl: 'https://football-live-streaming-api.p.rapidapi.com',
    sportStreamHost: 'sport-streaming-api.p.rapidapi.com',
    sportStreamUrl: 'https://sport-streaming-api.p.rapidapi.com',
  },
  streamSecret: process.env.STREAM_SECRET || 'default_stream_hmac_secret_key_123_abc',
  revalidate: 10,
  cacheTTL: 30,
  imageCacheTTL: 86400,
  defaultLeague: 'Premier League',
  sportCategories: ['football', 'basketball', 'tennis', 'motorsport', 'rugby', 'hockey', 'cricket', 'mma'],
};
