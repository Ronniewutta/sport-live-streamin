export class BaseProvider {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }

  async fetchMatches() {
    throw new Error('fetchMatches must be implemented');
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    throw new Error('resolveStreams must be implemented');
  }
}
