const NATIONAL_LEAGUES = [
  'FIFA World Cup', 'World Cup Qualifier', 'UEFA Nations League',
  'EURO', 'Copa America', 'AFCON', 'Asian Cup',
  'International Friendly', 'International Match', 'Friendly Match',
  'National Team', 'World Cup', 'FIFA', 'Friendlies',
];

const CLUB_LEAGUES = [
  'Premier League', 'La Liga', 'Bundesliga', 'Serie A', 'Ligue 1',
  'Champions League', 'Europa League', 'Conference League',
  'Super Lig', 'Eredivisie', 'Primeira Liga', 'Liga Nos',
  'MLS', 'Saudi Pro League', 'Indian Super League',
  'A-League', 'J-League', 'K League', 'Chinese Super League',
  'Brazilian Serie A', 'Argentine Primera',
  'Championship', 'League One', 'League Two',
  'DFB Pokal', 'Copa del Rey', 'FA Cup', 'League Cup',
  'Superettan', 'Allsvenskan', 'Eliteserien', 'Veikkausliiga',
  'NBA', 'WNBA', 'NCAA', 'Basketball',
  'Liga MX', 'MLS', 'USL Championship', 'NWSL',
  'Serie B', 'Ligue 2', '2. Bundesliga', 'La Liga 2',
  'Eredivisie', 'Primera Division', 'Liga Pro',
];

const BASKETBALL_TEAMS = {
  'Boston Celtics': { logo: 'https://media.api-sports.io/basketball/teams/1.png', country: 'us' },
  'Celtics': { logo: 'https://media.api-sports.io/basketball/teams/1.png', country: 'us' },
  'Brooklyn Nets': { logo: 'https://media.api-sports.io/basketball/teams/2.png', country: 'us' },
  'Nets': { logo: 'https://media.api-sports.io/basketball/teams/2.png', country: 'us' },
  'New York Knicks': { logo: 'https://media.api-sports.io/basketball/teams/3.png', country: 'us' },
  'Knicks': { logo: 'https://media.api-sports.io/basketball/teams/3.png', country: 'us' },
  'Philadelphia 76ers': { logo: 'https://media.api-sports.io/basketball/teams/4.png', country: 'us' },
  '76ers': { logo: 'https://media.api-sports.io/basketball/teams/4.png', country: 'us' },
  'Toronto Raptors': { logo: 'https://media.api-sports.io/basketball/teams/5.png', country: 'ca' },
  'Raptors': { logo: 'https://media.api-sports.io/basketball/teams/5.png', country: 'ca' },
  'Chicago Bulls': { logo: 'https://media.api-sports.io/basketball/teams/6.png', country: 'us' },
  'Bulls': { logo: 'https://media.api-sports.io/basketball/teams/6.png', country: 'us' },
  'Cleveland Cavaliers': { logo: 'https://media.api-sports.io/basketball/teams/7.png', country: 'us' },
  'Cavaliers': { logo: 'https://media.api-sports.io/basketball/teams/7.png', country: 'us' },
  'Detroit Pistons': { logo: 'https://media.api-sports.io/basketball/teams/8.png', country: 'us' },
  'Pistons': { logo: 'https://media.api-sports.io/basketball/teams/8.png', country: 'us' },
  'Indiana Pacers': { logo: 'https://media.api-sports.io/basketball/teams/9.png', country: 'us' },
  'Pacers': { logo: 'https://media.api-sports.io/basketball/teams/9.png', country: 'us' },
  'Milwaukee Bucks': { logo: 'https://media.api-sports.io/basketball/teams/10.png', country: 'us' },
  'Bucks': { logo: 'https://media.api-sports.io/basketball/teams/10.png', country: 'us' },
  'Miami Heat': { logo: 'https://media.api-sports.io/basketball/teams/11.png', country: 'us' },
  'Heat': { logo: 'https://media.api-sports.io/basketball/teams/11.png', country: 'us' },
  'Orlando Magic': { logo: 'https://media.api-sports.io/basketball/teams/12.png', country: 'us' },
  'Magic': { logo: 'https://media.api-sports.io/basketball/teams/12.png', country: 'us' },
  'Atlanta Hawks': { logo: 'https://media.api-sports.io/basketball/teams/13.png', country: 'us' },
  'Hawks': { logo: 'https://media.api-sports.io/basketball/teams/13.png', country: 'us' },
  'Charlotte Hornets': { logo: 'https://media.api-sports.io/basketball/teams/14.png', country: 'us' },
  'Hornets': { logo: 'https://media.api-sports.io/basketball/teams/14.png', country: 'us' },
  'Washington Wizards': { logo: 'https://media.api-sports.io/basketball/teams/15.png', country: 'us' },
  'Wizards': { logo: 'https://media.api-sports.io/basketball/teams/15.png', country: 'us' },
  'Denver Nuggets': { logo: 'https://media.api-sports.io/basketball/teams/16.png', country: 'us' },
  'Nuggets': { logo: 'https://media.api-sports.io/basketball/teams/16.png', country: 'us' },
  'Minnesota Timberwolves': { logo: 'https://media.api-sports.io/basketball/teams/17.png', country: 'us' },
  'Timberwolves': { logo: 'https://media.api-sports.io/basketball/teams/17.png', country: 'us' },
  'Oklahoma City Thunder': { logo: 'https://media.api-sports.io/basketball/teams/18.png', country: 'us' },
  'Thunder': { logo: 'https://media.api-sports.io/basketball/teams/18.png', country: 'us' },
  'Portland Trail Blazers': { logo: 'https://media.api-sports.io/basketball/teams/19.png', country: 'us' },
  'Trail Blazers': { logo: 'https://media.api-sports.io/basketball/teams/19.png', country: 'us' },
  'Utah Jazz': { logo: 'https://media.api-sports.io/basketball/teams/20.png', country: 'us' },
  'Jazz': { logo: 'https://media.api-sports.io/basketball/teams/20.png', country: 'us' },
  'Golden State Warriors': { logo: 'https://media.api-sports.io/basketball/teams/21.png', country: 'us' },
  'Warriors': { logo: 'https://media.api-sports.io/basketball/teams/21.png', country: 'us' },
  'LA Clippers': { logo: 'https://media.api-sports.io/basketball/teams/22.png', country: 'us' },
  'Clippers': { logo: 'https://media.api-sports.io/basketball/teams/22.png', country: 'us' },
  'Los Angeles Lakers': { logo: 'https://media.api-sports.io/basketball/teams/23.png', country: 'us' },
  'Lakers': { logo: 'https://media.api-sports.io/basketball/teams/23.png', country: 'us' },
  'Phoenix Suns': { logo: 'https://media.api-sports.io/basketball/teams/24.png', country: 'us' },
  'Suns': { logo: 'https://media.api-sports.io/basketball/teams/24.png', country: 'us' },
  'Sacramento Kings': { logo: 'https://media.api-sports.io/basketball/teams/25.png', country: 'us' },
  'Kings': { logo: 'https://media.api-sports.io/basketball/teams/25.png', country: 'us' },
  'Dallas Mavericks': { logo: 'https://media.api-sports.io/basketball/teams/26.png', country: 'us' },
  'Mavericks': { logo: 'https://media.api-sports.io/basketball/teams/26.png', country: 'us' },
  'Houston Rockets': { logo: 'https://media.api-sports.io/basketball/teams/27.png', country: 'us' },
  'Rockets': { logo: 'https://media.api-sports.io/basketball/teams/27.png', country: 'us' },
  'Memphis Grizzlies': { logo: 'https://media.api-sports.io/basketball/teams/28.png', country: 'us' },
  'Grizzlies': { logo: 'https://media.api-sports.io/basketball/teams/28.png', country: 'us' },
  'New Orleans Pelicans': { logo: 'https://media.api-sports.io/basketball/teams/29.png', country: 'us' },
  'Pelicans': { logo: 'https://media.api-sports.io/basketball/teams/29.png', country: 'us' },
  'San Antonio Spurs': { logo: 'https://media.api-sports.io/basketball/teams/30.png', country: 'us' },
  'Spurs': { logo: 'https://media.api-sports.io/basketball/teams/30.png', country: 'us' },
};

const COUNTRY_FLAGS = {
  'AF': ['Afghanistan'],
  'AL': ['Albania'],
  'DZ': ['Algeria'],
  'AD': ['Andorra'],
  'AO': ['Angola'],
  'AG': ['Antigua and Barbuda'],
  'AR': ['Argentina'],
  'AM': ['Armenia'],
  'AU': ['Australia'],
  'AT': ['Austria'],
  'AZ': ['Azerbaijan'],
  'BS': ['Bahamas'],
  'BH': ['Bahrain'],
  'BD': ['Bangladesh'],
  'BB': ['Barbados'],
  'BY': ['Belarus'],
  'BE': ['Belgium'],
  'BZ': ['Belize'],
  'BJ': ['Benin'],
  'BT': ['Bhutan'],
  'BO': ['Bolivia', 'Bolivarian Republic of'],
  'BA': ['Bosnia and Herzegovina', 'Bosnia'],
  'BW': ['Botswana'],
  'BR': ['Brazil'],
  'BN': ['Brunei'],
  'BG': ['Bulgaria'],
  'BF': ['Burkina Faso'],
  'BI': ['Burundi'],
  'CV': ['Cabo Verde', 'Cape Verde'],
  'KH': ['Cambodia'],
  'CM': ['Cameroon'],
  'CA': ['Canada'],
  'CF': ['Central African Republic'],
  'TD': ['Chad'],
  'CL': ['Chile'],
  'CN': ['China', 'China PR'],
  'CO': ['Colombia'],
  'KM': ['Comoros'],
  'CG': ['Congo', 'Congo-Brazzaville'],
  'CD': ['Congo DR', 'DR Congo', 'Democratic Republic of the Congo'],
  'CR': ['Costa Rica'],
  'CI': ['Côte d\'Ivoire', 'Ivory Coast'],
  'HR': ['Croatia'],
  'CU': ['Cuba'],
  'CW': ['Curaçao', 'Curacao'],
  'CY': ['Cyprus'],
  'CZ': ['Czech Republic', 'Czechia'],
  'DK': ['Denmark'],
  'DJ': ['Djibouti'],
  'DM': ['Dominica'],
  'DO': ['Dominican Republic'],
  'EC': ['Ecuador'],
  'EG': ['Egypt'],
  'SV': ['El Salvador'],
  'GQ': ['Equatorial Guinea'],
  'ER': ['Eritrea'],
  'EE': ['Estonia'],
  'SZ': ['Eswatini', 'Swaziland'],
  'ET': ['Ethiopia'],
  'FJ': ['Fiji'],
  'FI': ['Finland'],
  'FR': ['France'],
  'GA': ['Gabon'],
  'GM': ['Gambia'],
  'GE': ['Georgia'],
  'DE': ['Germany', 'Deutschland'],
  'GH': ['Ghana'],
  'GR': ['Greece'],
  'GD': ['Grenada'],
  'GT': ['Guatemala'],
  'GN': ['Guinea'],
  'GW': ['Guinea-Bissau'],
  'GY': ['Guyana'],
  'HT': ['Haiti'],
  'HN': ['Honduras'],
  'HK': ['Hong Kong'],
  'HU': ['Hungary'],
  'IS': ['Iceland'],
  'IN': ['India'],
  'ID': ['Indonesia'],
  'IR': ['Iran'],
  'IQ': ['Iraq'],
  'IE': ['Ireland', 'Republic of Ireland'],
  'IL': ['Israel'],
  'IT': ['Italy'],
  'JM': ['Jamaica'],
  'JP': ['Japan'],
  'JO': ['Jordan'],
  'KZ': ['Kazakhstan'],
  'KE': ['Kenya'],
  'KI': ['Kiribati'],
  'KP': ['North Korea'],
  'KR': ['South Korea', 'Korea Republic'],
  'KW': ['Kuwait'],
  'KG': ['Kyrgyzstan'],
  'LA': ['Laos'],
  'LV': ['Latvia'],
  'LB': ['Lebanon'],
  'LS': ['Lesotho'],
  'LR': ['Liberia'],
  'LY': ['Libya'],
  'LI': ['Liechtenstein'],
  'LT': ['Lithuania'],
  'LU': ['Luxembourg'],
  'MO': ['Macau'],
  'MG': ['Madagascar'],
  'MW': ['Malawi'],
  'MY': ['Malaysia'],
  'MV': ['Maldives'],
  'ML': ['Mali'],
  'MT': ['Malta'],
  'MH': ['Marshall Islands'],
  'MR': ['Mauritania'],
  'MU': ['Mauritius'],
  'MX': ['Mexico'],
  'FM': ['Micronesia'],
  'MD': ['Moldova'],
  'MC': ['Monaco'],
  'MN': ['Mongolia'],
  'ME': ['Montenegro'],
  'MA': ['Morocco'],
  'MZ': ['Mozambique'],
  'MM': ['Myanmar'],
  'NA': ['Namibia'],
  'NR': ['Nauru'],
  'NP': ['Nepal'],
  'NL': ['Netherlands', 'Holland'],
  'NZ': ['New Zealand'],
  'NI': ['Nicaragua'],
  'NE': ['Niger'],
  'NG': ['Nigeria'],
  'MK': ['North Macedonia', 'FYR Macedonia'],
  'NO': ['Norway'],
  'OM': ['Oman'],
  'PK': ['Pakistan'],
  'PW': ['Palau'],
  'PS': ['Palestine', 'Palestinian Territories'],
  'PA': ['Panama'],
  'PG': ['Papua New Guinea'],
  'PY': ['Paraguay'],
  'PE': ['Peru'],
  'PH': ['Philippines'],
  'PL': ['Poland'],
  'PT': ['Portugal'],
  'QA': ['Qatar'],
  'RO': ['Romania'],
  'RU': ['Russia'],
  'RW': ['Rwanda'],
  'KN': ['Saint Kitts and Nevis'],
  'LC': ['Saint Lucia'],
  'VC': ['Saint Vincent and the Grenadines'],
  'WS': ['Samoa'],
  'SM': ['San Marino'],
  'ST': ['São Tomé and Príncipe'],
  'SA': ['Saudi Arabia'],
  'SN': ['Senegal'],
  'RS': ['Serbia'],
  'SC': ['Seychelles'],
  'SL': ['Sierra Leone'],
  'SG': ['Singapore'],
  'SK': ['Slovakia'],
  'SI': ['Slovenia'],
  'SB': ['Solomon Islands'],
  'SO': ['Somalia'],
  'ZA': ['South Africa'],
  'SS': ['South Sudan'],
  'ES': ['Spain'],
  'LK': ['Sri Lanka'],
  'SD': ['Sudan'],
  'SR': ['Suriname'],
  'SE': ['Sweden'],
  'CH': ['Switzerland'],
  'SY': ['Syria'],
  'TW': ['Chinese Taipei', 'Taiwan'],
  'TJ': ['Tajikistan'],
  'TZ': ['Tanzania'],
  'TH': ['Thailand'],
  'TL': ['Timor-Leste', 'East Timor'],
  'TG': ['Togo'],
  'TO': ['Tonga'],
  'TT': ['Trinidad and Tobago', 'Trinidad'],
  'TN': ['Tunisia'],
  'TR': ['Turkey', 'Türkiye'],
  'TM': ['Turkmenistan'],
  'TV': ['Tuvalu'],
  'UG': ['Uganda'],
  'UA': ['Ukraine'],
  'AE': ['United Arab Emirates', 'UAE'],
  'GB': ['England', 'United Kingdom', 'Great Britain', 'Wales', 'Scotland'],
  'US': ['United States', 'USA', 'America'],
  'UY': ['Uruguay'],
  'UZ': ['Uzbekistan'],
  'VU': ['Vanuatu'],
  'VA': ['Vatican City'],
  'VE': ['Venezuela'],
  'VN': ['Vietnam'],
  'YE': ['Yemen'],
  'ZM': ['Zambia'],
  'ZW': ['Zimbabwe'],
};

const COMMON_CLUBS = {
  'Arsenal': { logo: 'https://media.api-sports.io/football/teams/42.png', country: 'gb' },
  'Chelsea': { logo: 'https://media.api-sports.io/football/teams/49.png', country: 'gb' },
  'Manchester United': { logo: 'https://media.api-sports.io/football/teams/33.png', country: 'gb' },
  'Manchester City': { logo: 'https://media.api-sports.io/football/teams/50.png', country: 'gb' },
  'Liverpool': { logo: 'https://media.api-sports.io/football/teams/40.png', country: 'gb' },
  'Tottenham': { logo: 'https://media.api-sports.io/football/teams/47.png', country: 'gb' },
  'Newcastle United': { logo: 'https://media.api-sports.io/football/teams/34.png', country: 'gb' },
  'Aston Villa': { logo: 'https://media.api-sports.io/football/teams/66.png', country: 'gb' },
  'Brighton': { logo: 'https://media.api-sports.io/football/teams/51.png', country: 'gb' },
  'West Ham': { logo: 'https://media.api-sports.io/football/teams/48.png', country: 'gb' },
  'Brentford': { logo: 'https://media.api-sports.io/football/teams/55.png', country: 'gb' },
  'Crystal Palace': { logo: 'https://media.api-sports.io/football/teams/52.png', country: 'gb' },
  'Wolves': { logo: 'https://media.api-sports.io/football/teams/39.png', country: 'gb' },
  'Fulham': { logo: 'https://media.api-sports.io/football/teams/36.png', country: 'gb' },
  'Nottingham Forest': { logo: 'https://media.api-sports.io/football/teams/65.png', country: 'gb' },
  'Bournemouth': { logo: 'https://media.api-sports.io/football/teams/35.png', country: 'gb' },
  'Everton': { logo: 'https://media.api-sports.io/football/teams/45.png', country: 'gb' },
  'Ipswich Town': { logo: 'https://media.api-sports.io/football/teams/57.png', country: 'gb' },
  'Leicester City': { logo: 'https://media.api-sports.io/football/teams/46.png', country: 'gb' },
  'Southampton': { logo: 'https://media.api-sports.io/football/teams/41.png', country: 'gb' },
  'Leeds United': { logo: 'https://media.api-sports.io/football/teams/63.png', country: 'gb' },
  'Burnley': { logo: 'https://media.api-sports.io/football/teams/44.png', country: 'gb' },
  'Sheffield United': { logo: 'https://media.api-sports.io/football/teams/62.png', country: 'gb' },
  'Norwich City': { logo: 'https://media.api-sports.io/football/teams/71.png', country: 'gb' },
  'Watford': { logo: 'https://media.api-sports.io/football/teams/76.png', country: 'gb' },
  'Stoke City': { logo: 'https://media.api-sports.io/football/teams/72.png', country: 'gb' },
  'Swansea City': { logo: 'https://media.api-sports.io/football/teams/73.png', country: 'gb' },
  'West Brom': { logo: 'https://media.api-sports.io/football/teams/60.png', country: 'gb' },
  'Middlesbrough': { logo: 'https://media.api-sports.io/football/teams/54.png', country: 'gb' },
  'Blackburn Rovers': { logo: 'https://media.api-sports.io/football/teams/64.png', country: 'gb' },
  'Huddersfield Town': { logo: 'https://media.api-sports.io/football/teams/174.png', country: 'gb' },
  'Real Madrid': { logo: 'https://media.api-sports.io/football/teams/541.png', country: 'es' },
  'Barcelona': { logo: 'https://media.api-sports.io/football/teams/529.png', country: 'es' },
  'Atletico Madrid': { logo: 'https://media.api-sports.io/football/teams/530.png', country: 'es' },
  'Sevilla': { logo: 'https://media.api-sports.io/football/teams/536.png', country: 'es' },
  'Real Sociedad': { logo: 'https://media.api-sports.io/football/teams/548.png', country: 'es' },
  'Villarreal': { logo: 'https://media.api-sports.io/football/teams/531.png', country: 'es' },
  'Athletic Bilbao': { logo: 'https://media.api-sports.io/football/teams/532.png', country: 'es' },
  'Real Betis': { logo: 'https://media.api-sports.io/football/teams/543.png', country: 'es' },
  'Valencia': { logo: 'https://media.api-sports.io/football/teams/533.png', country: 'es' },
  'Girona': { logo: 'https://media.api-sports.io/football/teams/547.png', country: 'es' },
  'Osasuna': { logo: 'https://media.api-sports.io/football/teams/537.png', country: 'es' },
  'Celta Vigo': { logo: 'https://media.api-sports.io/football/teams/534.png', country: 'es' },
  'Getafe': { logo: 'https://media.api-sports.io/football/teams/546.png', country: 'es' },
  'Espanyol': { logo: 'https://media.api-sports.io/football/teams/540.png', country: 'es' },
  'Mallorca': { logo: 'https://media.api-sports.io/football/teams/535.png', country: 'es' },
  'Las Palmas': { logo: 'https://media.api-sports.io/football/teams/538.png', country: 'es' },
  'Alaves': { logo: 'https://media.api-sports.io/football/teams/542.png', country: 'es' },
  'Rayo Vallecano': { logo: 'https://media.api-sports.io/football/teams/539.png', country: 'es' },
  'Bayern Munich': { logo: 'https://media.api-sports.io/football/teams/157.png', country: 'de' },
  'Borussia Dortmund': { logo: 'https://media.api-sports.io/football/teams/165.png', country: 'de' },
  'Bayer Leverkusen': { logo: 'https://media.api-sports.io/football/teams/168.png', country: 'de' },
  'RB Leipzig': { logo: 'https://media.api-sports.io/football/teams/173.png', country: 'de' },
  'Eintracht Frankfurt': { logo: 'https://media.api-sports.io/football/teams/169.png', country: 'de' },
  'VfB Stuttgart': { logo: 'https://media.api-sports.io/football/teams/172.png', country: 'de' },
  'Wolfsburg': { logo: 'https://media.api-sports.io/football/teams/161.png', country: 'de' },
  'Freiburg': { logo: 'https://media.api-sports.io/football/teams/160.png', country: 'de' },
  'Borussia Monchengladbach': { logo: 'https://media.api-sports.io/football/teams/163.png', country: 'de' },
  'Union Berlin': { logo: 'https://media.api-sports.io/football/teams/182.png', country: 'de' },
  'Werder Bremen': { logo: 'https://media.api-sports.io/football/teams/158.png', country: 'de' },
  'Hoffenheim': { logo: 'https://media.api-sports.io/football/teams/167.png', country: 'de' },
  'Mainz': { logo: 'https://media.api-sports.io/football/teams/164.png', country: 'de' },
  'Augsburg': { logo: 'https://media.api-sports.io/football/teams/175.png', country: 'de' },
  'Darmstadt': { logo: 'https://media.api-sports.io/football/teams/171.png', country: 'de' },
  'Heidenheim': { logo: 'https://media.api-sports.io/football/teams/196.png', country: 'de' },
  'Holstein Kiel': { logo: 'https://media.api-sports.io/football/teams/194.png', country: 'de' },
  'Juventus': { logo: 'https://media.api-sports.io/football/teams/489.png', country: 'it' },
  'AC Milan': { logo: 'https://media.api-sports.io/football/teams/489.png', country: 'it' },
  'Inter Milan': { logo: 'https://media.api-sports.io/football/teams/505.png', country: 'it' },
  'Napoli': { logo: 'https://media.api-sports.io/football/teams/492.png', country: 'it' },
  'AS Roma': { logo: 'https://media.api-sports.io/football/teams/497.png', country: 'it' },
  'Lazio': { logo: 'https://media.api-sports.io/football/teams/487.png', country: 'it' },
  'Atalanta': { logo: 'https://media.api-sports.io/football/teams/494.png', country: 'it' },
  'Fiorentina': { logo: 'https://media.api-sports.io/football/teams/496.png', country: 'it' },
  'Bologna': { logo: 'https://media.api-sports.io/football/teams/493.png', country: 'it' },
  'Torino': { logo: 'https://media.api-sports.io/football/teams/490.png', country: 'it' },
  'Monza': { logo: 'https://media.api-sports.io/football/teams/545.png', country: 'it' },
  'Genoa': { logo: 'https://media.api-sports.io/football/teams/488.png', country: 'it' },
  'Cagliari': { logo: 'https://media.api-sports.io/football/teams/498.png', country: 'it' },
  'Lecce': { logo: 'https://media.api-sports.io/football/teams/491.png', country: 'it' },
  'Verona': { logo: 'https://media.api-sports.io/football/teams/486.png', country: 'it' },
  'Udinese': { logo: 'https://media.api-sports.io/football/teams/495.png', country: 'it' },
  'Empoli': { logo: 'https://media.api-sports.io/football/teams/499.png', country: 'it' },
  'Sassuolo': { logo: 'https://media.api-sports.io/football/teams/488.png', country: 'it' },
  'Frosinone': { logo: 'https://media.api-sports.io/football/teams/523.png', country: 'it' },
  'PSG': { logo: 'https://media.api-sports.io/football/teams/85.png', country: 'fr' },
  'Marseille': { logo: 'https://media.api-sports.io/football/teams/81.png', country: 'fr' },
  'Lyon': { logo: 'https://media.api-sports.io/football/teams/80.png', country: 'fr' },
  'Monaco': { logo: 'https://media.api-sports.io/football/teams/91.png', country: 'fr' },
  'Lille': { logo: 'https://media.api-sports.io/football/teams/79.png', country: 'fr' },
  'Nice': { logo: 'https://media.api-sports.io/football/teams/82.png', country: 'fr' },
  'Lens': { logo: 'https://media.api-sports.io/football/teams/83.png', country: 'fr' },
  'Rennes': { logo: 'https://media.api-sports.io/football/teams/94.png', country: 'fr' },
  'Strasbourg': { logo: 'https://media.api-sports.io/football/teams/84.png', country: 'fr' },
  'Nantes': { logo: 'https://media.api-sports.io/football/teams/86.png', country: 'fr' },
  'Montpellier': { logo: 'https://media.api-sports.io/football/teams/88.png', country: 'fr' },
  'Reims': { logo: 'https://media.api-sports.io/football/teams/93.png', country: 'fr' },
  'Toulouse': { logo: 'https://media.api-sports.io/football/teams/96.png', country: 'fr' },
  'Brest': { logo: 'https://media.api-sports.io/football/teams/99.png', country: 'fr' },
  'Metz': { logo: 'https://media.api-sports.io/football/teams/89.png', country: 'fr' },
  'Le Havre': { logo: 'https://media.api-sports.io/football/teams/92.png', country: 'fr' },
  'Lorient': { logo: 'https://media.api-sports.io/football/teams/87.png', country: 'fr' },
  'Clermont': { logo: 'https://media.api-sports.io/football/teams/100.png', country: 'fr' },
  'Ajax': { logo: 'https://media.api-sports.io/football/teams/88.png', country: 'nl' },
  'PSV': { logo: 'https://media.api-sports.io/football/teams/89.png', country: 'nl' },
  'Feyenoord': { logo: 'https://media.api-sports.io/football/teams/84.png', country: 'nl' },
  'AZ': { logo: 'https://media.api-sports.io/football/teams/86.png', country: 'nl' },
  'Twente': { logo: 'https://media.api-sports.io/football/teams/82.png', country: 'nl' },
  'Utrecht': { logo: 'https://media.api-sports.io/football/teams/85.png', country: 'nl' },
  'Vitesse': { logo: 'https://media.api-sports.io/football/teams/83.png', country: 'nl' },
  'Heerenveen': { logo: 'https://media.api-sports.io/football/teams/81.png', country: 'nl' },
  'Benfica': { logo: 'https://media.api-sports.io/football/teams/248.png', country: 'pt' },
  'Porto': { logo: 'https://media.api-sports.io/football/teams/250.png', country: 'pt' },
  'Sporting CP': { logo: 'https://media.api-sports.io/football/teams/249.png', country: 'pt' },
  'Braga': { logo: 'https://media.api-sports.io/football/teams/251.png', country: 'pt' },
  'Galatasaray': { logo: 'https://media.api-sports.io/football/teams/645.png', country: 'tr' },
  'Fenerbahce': { logo: 'https://media.api-sports.io/football/teams/646.png', country: 'tr' },
  'Besiktas': { logo: 'https://media.api-sports.io/football/teams/644.png', country: 'tr' },
  'Trabzonspor': { logo: 'https://media.api-sports.io/football/teams/647.png', country: 'tr' },
  'Barcelona SC': { logo: 'https://media.api-sports.io/football/teams/1910.png', country: 'ec' },
  'Flamengo': { logo: 'https://media.api-sports.io/football/teams/1964.png', country: 'br' },
  'Palmeiras': { logo: 'https://media.api-sports.io/football/teams/1970.png', country: 'br' },
  'Sao Paulo': { logo: 'https://media.api-sports.io/football/teams/1969.png', country: 'br' },
  'Corinthians': { logo: 'https://media.api-sports.io/football/teams/1966.png', country: 'br' },
  'Internacional': { logo: 'https://media.api-sports.io/football/teams/1965.png', country: 'br' },
  'Gremio': { logo: 'https://media.api-sports.io/football/teams/1963.png', country: 'br' },
  'Santos': { logo: 'https://media.api-sports.io/football/teams/1972.png', country: 'br' },
  'River Plate': { logo: 'https://media.api-sports.io/football/teams/1981.png', country: 'ar' },
  'Boca Juniors': { logo: 'https://media.api-sports.io/football/teams/1982.png', country: 'ar' },
  'Independiente': { logo: 'https://media.api-sports.io/football/teams/1983.png', country: 'ar' },
  'Racing Club': { logo: 'https://media.api-sports.io/football/teams/1984.png', country: 'ar' },
  'San Lorenzo': { logo: 'https://media.api-sports.io/football/teams/1985.png', country: 'ar' },
  'Estudiantes': { logo: 'https://media.api-sports.io/football/teams/1986.png', country: 'ar' },
  'Velez Sarsfield': { logo: 'https://media.api-sports.io/football/teams/1988.png', country: 'ar' },
  'Newells Old Boys': { logo: 'https://media.api-sports.io/football/teams/1987.png', country: 'ar' },
  'Celtic': { logo: 'https://media.api-sports.io/football/teams/173.png', country: 'gb' },
  'Rangers': { logo: 'https://media.api-sports.io/football/teams/174.png', country: 'gb' },
  'Club Brugge': { logo: 'https://media.api-sports.io/football/teams/116.png', country: 'be' },
  'Anderlecht': { logo: 'https://media.api-sports.io/football/teams/115.png', country: 'be' },
  'Genk': { logo: 'https://media.api-sports.io/football/teams/118.png', country: 'be' },
  'Red Star Belgrade': { logo: 'https://media.api-sports.io/football/teams/2013.png', country: 'rs' },
  'Partizan': { logo: 'https://media.api-sports.io/football/teams/2012.png', country: 'rs' },
  'Dynamo Kyiv': { logo: 'https://media.api-sports.io/football/teams/283.png', country: 'ua' },
  'Shakhtar Donetsk': { logo: 'https://media.api-sports.io/football/teams/282.png', country: 'ua' },
  'CSKA Moscow': { logo: 'https://media.api-sports.io/football/teams/313.png', country: 'ru' },
  'Spartak Moscow': { logo: 'https://media.api-sports.io/football/teams/314.png', country: 'ru' },
  'Zenit St Petersburg': { logo: 'https://media.api-sports.io/football/teams/315.png', country: 'ru' },
  'Seongnam FC': { logo: 'https://media.api-sports.io/football/teams/2918.png', country: 'kr' },
  'Jeonbuk': { logo: 'https://media.api-sports.io/football/teams/2921.png', country: 'kr' },
  'Ulsan HD': { logo: 'https://media.api-sports.io/football/teams/2919.png', country: 'kr' },
  'Al Nassr': { logo: 'https://media.api-sports.io/football/teams/2932.png', country: 'sa' },
  'Al Hilal': { logo: 'https://media.api-sports.io/football/teams/2933.png', country: 'sa' },
  'Al Ahli': { logo: 'https://media.api-sports.io/football/teams/2934.png', country: 'sa' },
  'Al Ittihad': { logo: 'https://media.api-sports.io/football/teams/2935.png', country: 'sa' },
  'Al Shabab': { logo: 'https://media.api-sports.io/football/teams/2936.png', country: 'sa' },
  'Kashima Antlers': { logo: 'https://media.api-sports.io/football/teams/2940.png', country: 'jp' },
  'Yokohama F Marinos': { logo: 'https://media.api-sports.io/football/teams/2941.png', country: 'jp' },
  'Vissel Kobe': { logo: 'https://media.api-sports.io/football/teams/2942.png', country: 'jp' },
  'Urawa Red Diamonds': { logo: 'https://media.api-sports.io/football/teams/2943.png', country: 'jp' },
  'Persepolis': { logo: 'https://media.api-sports.io/football/teams/1022.png', country: 'ir' },
  'Esteghlal': { logo: 'https://media.api-sports.io/football/teams/1023.png', country: 'ir' },
  'Al Ahly': { logo: 'https://media.api-sports.io/football/teams/996.png', country: 'eg' },
  'Zamalek': { logo: 'https://media.api-sports.io/football/teams/997.png', country: 'eg' },
  'Kaizer Chiefs': { logo: 'https://media.api-sports.io/football/teams/3246.png', country: 'za' },
  'Orlando Pirates': { logo: 'https://media.api-sports.io/football/teams/3247.png', country: 'za' },
  'Mamelodi Sundowns': { logo: 'https://media.api-sports.io/football/teams/3248.png', country: 'za' },
  'Guangzhou FC': { logo: 'https://media.api-sports.io/football/teams/1091.png', country: 'cn' },
  'Beijing Guoan': { logo: 'https://media.api-sports.io/football/teams/1092.png', country: 'cn' },
  'Shanghai Port': { logo: 'https://media.api-sports.io/football/teams/1093.png', country: 'cn' },
  'Melbourne Victory': { logo: 'https://media.api-sports.io/football/teams/1888.png', country: 'au' },
  'Sydney FC': { logo: 'https://media.api-sports.io/football/teams/1887.png', country: 'au' },
  'Club America': { logo: 'https://media.api-sports.io/football/teams/1928.png', country: 'mx' },
  'Cruz Azul': { logo: 'https://media.api-sports.io/football/teams/1929.png', country: 'mx' },
  'Chivas': { logo: 'https://media.api-sports.io/football/teams/1930.png', country: 'mx' },
  'Tigres UANL': { logo: 'https://media.api-sports.io/football/teams/1931.png', country: 'mx' },
  'Monterrey': { logo: 'https://media.api-sports.io/football/teams/1932.png', country: 'mx' },
  'Inter Miami': { logo: 'https://media.api-sports.io/football/teams/1954.png', country: 'us' },
  'LA Galaxy': { logo: 'https://media.api-sports.io/football/teams/1955.png', country: 'us' },
  'Atlanta United': { logo: 'https://media.api-sports.io/football/teams/1956.png', country: 'us' },
  'Seattle Sounders': { logo: 'https://media.api-sports.io/football/teams/1957.png', country: 'us' },
  'Portland Timbers': { logo: 'https://media.api-sports.io/football/teams/1960.png', country: 'us' },
  'LAFC': { logo: 'https://media.api-sports.io/football/teams/1961.png', country: 'us' },
  'NYCFC': { logo: 'https://media.api-sports.io/football/teams/1962.png', country: 'us' },
  'Nashville SC': { logo: 'https://media.api-sports.io/football/teams/1963.png', country: 'us' },
  'Austin FC': { logo: 'https://media.api-sports.io/football/teams/1964.png', country: 'us' },
  'Charlotte FC': { logo: 'https://media.api-sports.io/football/teams/1965.png', country: 'us' },
  'St. Louis City SC': { logo: 'https://media.api-sports.io/football/teams/1966.png', country: 'us' },
  'Club Leon': { logo: 'https://media.api-sports.io/football/teams/1933.png', country: 'mx' },
  'Pumas UNAM': { logo: 'https://media.api-sports.io/football/teams/1934.png', country: 'mx' },
  'Santos Laguna': { logo: 'https://media.api-sports.io/football/teams/1935.png', country: 'mx' },
  'Toluca': { logo: 'https://media.api-sports.io/football/teams/1936.png', country: 'mx' },
  'Atlas': { logo: 'https://media.api-sports.io/football/teams/1937.png', country: 'mx' },
  'Pachuca': { logo: 'https://media.api-sports.io/football/teams/1938.png', country: 'mx' },
  'Tigres': { logo: 'https://media.api-sports.io/football/teams/1931.png', country: 'mx' },
  'Guadalajara': { logo: 'https://media.api-sports.io/football/teams/1930.png', country: 'mx' },
  'Velez Sarsfield': { logo: 'https://media.api-sports.io/football/teams/1988.png', country: 'ar' },
  'Lanus': { logo: 'https://media.api-sports.io/football/teams/1989.png', country: 'ar' },
  'Defensa Y Justicia': { logo: 'https://media.api-sports.io/football/teams/1990.png', country: 'ar' },
  'Argentinos Juniors': { logo: 'https://media.api-sports.io/football/teams/1991.png', country: 'ar' },
  'Huracan': { logo: 'https://media.api-sports.io/football/teams/1992.png', country: 'ar' },
  'Gremio': { logo: 'https://media.api-sports.io/football/teams/1963.png', country: 'br' },
  'Cruzeiro': { logo: 'https://media.api-sports.io/football/teams/1973.png', country: 'br' },
  'Atletico Mineiro': { logo: 'https://media.api-sports.io/football/teams/1974.png', country: 'br' },
  'Fluminense': { logo: 'https://media.api-sports.io/football/teams/1975.png', country: 'br' },
  'Vasco da Gama': { logo: 'https://media.api-sports.io/football/teams/1976.png', country: 'br' },
  'Botafogo': { logo: 'https://media.api-sports.io/football/teams/1977.png', country: 'br' },
  'Bahia': { logo: 'https://media.api-sports.io/football/teams/1978.png', country: 'br' },
  'Sport Recife': { logo: 'https://media.api-sports.io/football/teams/1979.png', country: 'br' },
  'Fiorentina': { logo: 'https://media.api-sports.io/football/teams/496.png', country: 'it' },
  'Napoli': { logo: 'https://media.api-sports.io/football/teams/492.png', country: 'it' },
  'Lazio': { logo: 'https://media.api-sports.io/football/teams/487.png', country: 'it' },
  'Sampdoria': { logo: 'https://media.api-sports.io/football/teams/501.png', country: 'it' },
  'Palermo': { logo: 'https://media.api-sports.io/football/teams/502.png', country: 'it' },
  'Parma': { logo: 'https://media.api-sports.io/football/teams/503.png', country: 'it' },
  'Venezia': { logo: 'https://media.api-sports.io/football/teams/504.png', country: 'it' },
  'Hellas Verona': { logo: 'https://media.api-sports.io/football/teams/486.png', country: 'it' },
  'Werder Bremen': { logo: 'https://media.api-sports.io/football/teams/158.png', country: 'de' },
  'Borussia Dortmund': { logo: 'https://media.api-sports.io/football/teams/165.png', country: 'de' },
  'Schalke 04': { logo: 'https://media.api-sports.io/football/teams/162.png', country: 'de' },
  'Hamburger SV': { logo: 'https://media.api-sports.io/football/teams/159.png', country: 'de' },
  'Hannover 96': { logo: 'https://media.api-sports.io/football/teams/166.png', country: 'de' },
  'Nurnberg': { logo: 'https://media.api-sports.io/football/teams/170.png', country: 'de' },
  'Hertha Berlin': { logo: 'https://media.api-sports.io/football/teams/176.png', country: 'de' },
  'Monaco': { logo: 'https://media.api-sports.io/football/teams/91.png', country: 'fr' },
  'Saint-Etienne': { logo: 'https://media.api-sports.io/football/teams/95.png', country: 'fr' },
  'Bordeaux': { logo: 'https://media.api-sports.io/football/teams/90.png', country: 'fr' },
  'Auxerre': { logo: 'https://media.api-sports.io/football/teams/97.png', country: 'fr' },
  'Sochaux': { logo: 'https://media.api-sports.io/football/teams/98.png', country: 'fr' },
  'Tottenham Hotspur': { logo: 'https://media.api-sports.io/football/teams/47.png', country: 'gb' },
  'Manchester United': { logo: 'https://media.api-sports.io/football/teams/33.png', country: 'gb' },
  'West Ham United': { logo: 'https://media.api-sports.io/football/teams/48.png', country: 'gb' },
  'Newcastle United': { logo: 'https://media.api-sports.io/football/teams/34.png', country: 'gb' },
  'Aston Villa': { logo: 'https://media.api-sports.io/football/teams/66.png', country: 'gb' },
  'Crystal Palace': { logo: 'https://media.api-sports.io/football/teams/52.png', country: 'gb' },
  'Wolverhampton Wanderers': { logo: 'https://media.api-sports.io/football/teams/39.png', country: 'gb' },
  'Nottingham Forest': { logo: 'https://media.api-sports.io/football/teams/65.png', country: 'gb' },
  'Leicester City': { logo: 'https://media.api-sports.io/football/teams/46.png', country: 'gb' },
  'Leeds United': { logo: 'https://media.api-sports.io/football/teams/63.png', country: 'gb' },
  'Sheffield United': { logo: 'https://media.api-sports.io/football/teams/62.png', country: 'gb' },
  'Norwich City': { logo: 'https://media.api-sports.io/football/teams/71.png', country: 'gb' },
  'Watford': { logo: 'https://media.api-sports.io/football/teams/76.png', country: 'gb' },
  'Sunderland': { logo: 'https://media.api-sports.io/football/teams/56.png', country: 'gb' },
  'Birmingham City': { logo: 'https://media.api-sports.io/football/teams/58.png', country: 'gb' },
  'Derby County': { logo: 'https://media.api-sports.io/football/teams/59.png', country: 'gb' },
  'Blackpool': { logo: 'https://media.api-sports.io/football/teams/67.png', country: 'gb' },
  'Bolton Wanderers': { logo: 'https://media.api-sports.io/football/teams/68.png', country: 'gb' },
  'Wigan Athletic': { logo: 'https://media.api-sports.io/football/teams/69.png', country: 'gb' },
  'Portsmouth': { logo: 'https://media.api-sports.io/football/teams/70.png', country: 'gb' },
  'Real Zaragoza': { logo: 'https://media.api-sports.io/football/teams/549.png', country: 'es' },
  'Deportivo Alaves': { logo: 'https://media.api-sports.io/football/teams/542.png', country: 'es' },
  'Real Valladolid': { logo: 'https://media.api-sports.io/football/teams/550.png', country: 'es' },
  'SD Eibar': { logo: 'https://media.api-sports.io/football/teams/551.png', country: 'es' },
  'Sporting Gijon': { logo: 'https://media.api-sports.io/football/teams/552.png', country: 'es' },
  'FC Koln': { logo: 'https://media.api-sports.io/football/teams/162.png', country: 'de' },
  'Hoffenheim': { logo: 'https://media.api-sports.io/football/teams/167.png', country: 'de' },
  'SC Freiburg': { logo: 'https://media.api-sports.io/football/teams/160.png', country: 'de' },
  'Mainz 05': { logo: 'https://media.api-sports.io/football/teams/164.png', country: 'de' },
  'VfL Wolfsburg': { logo: 'https://media.api-sports.io/football/teams/161.png', country: 'de' },
  'Bayer Leverkusen': { logo: 'https://media.api-sports.io/football/teams/168.png', country: 'de' },
  'RB Leipzig': { logo: 'https://media.api-sports.io/football/teams/173.png', country: 'de' },
  'Eintracht Frankfurt': { logo: 'https://media.api-sports.io/football/teams/169.png', country: 'de' },
  'Borussia Monchengladbach': { logo: 'https://media.api-sports.io/football/teams/163.png', country: 'de' },
  'VfB Stuttgart': { logo: 'https://media.api-sports.io/football/teams/172.png', country: 'de' },
  'Werder Bremen': { logo: 'https://media.api-sports.io/football/teams/158.png', country: 'de' },
  'Union Berlin': { logo: 'https://media.api-sports.io/football/teams/182.png', country: 'de' },
  'FC Augsburg': { logo: 'https://media.api-sports.io/basketball/teams/175.png', country: 'de' },
  'DSC Arminia Bielefeld': { logo: 'https://media.api-sports.io/football/teams/178.png', country: 'de' },
  'SpVgg Greuther Furth': { logo: 'https://media.api-sports.io/football/teams/179.png', country: 'de' },
  'Hannover 96': { logo: 'https://media.api-sports.io/football/teams/166.png', country: 'de' },
  'FC St. Pauli': { logo: 'https://media.api-sports.io/football/teams/180.png', country: 'de' },
  'Holstein Kiel': { logo: 'https://media.api-sports.io/football/teams/194.png', country: 'de' },
  'SC Paderborn 07': { logo: 'https://media.api-sports.io/football/teams/181.png', country: 'de' },
  'Fortuna Dusseldorf': { logo: 'https://media.api-sports.io/football/teams/177.png', country: 'de' },
  'Nurnberg': { logo: 'https://media.api-sports.io/football/teams/170.png', country: 'de' },
  'Kashima Antlers': { logo: 'https://media.api-sports.io/football/teams/2940.png', country: 'jp' },
  'Yokohama F. Marinos': { logo: 'https://media.api-sports.io/football/teams/2941.png', country: 'jp' },
  'Vissel Kobe': { logo: 'https://media.api-sports.io/football/teams/2942.png', country: 'jp' },
  'Urawa Red Diamonds': { logo: 'https://media.api-sports.io/football/teams/2943.png', country: 'jp' },
  'FC Tokyo': { logo: 'https://media.api-sports.io/football/teams/2944.png', country: 'jp' },
  'Nagoya Grampus': { logo: 'https://media.api-sports.io/football/teams/2945.png', country: 'jp' },
  'Cerezo Osaka': { logo: 'https://media.api-sports.io/football/teams/2946.png', country: 'jp' },
  'Gamba Osaka': { logo: 'https://media.api-sports.io/football/teams/2947.png', country: 'jp' },
  'Sanfrecce Hiroshima': { logo: 'https://media.api-sports.io/football/teams/2948.png', country: 'jp' },
  'Kashiwa Reysol': { logo: 'https://media.api-sports.io/football/teams/2949.png', country: 'jp' },
  'Consadole Sapporo': { logo: 'https://media.api-sports.io/football/teams/2950.png', country: 'jp' },
  'Shimizu S-Pulse': { logo: 'https://media.api-sports.io/football/teams/2951.png', country: 'jp' },
  'Tokyo Verdy': { logo: 'https://media.api-sports.io/football/teams/2952.png', country: 'jp' },
  'Al Ittihad': { logo: 'https://media.api-sports.io/football/teams/2935.png', country: 'sa' },
  'Al Nassr': { logo: 'https://media.api-sports.io/football/teams/2932.png', country: 'sa' },
  'Al Hilal': { logo: 'https://media.api-sports.io/football/teams/2933.png', country: 'sa' },
  'Al Ahli': { logo: 'https://media.api-sports.io/football/teams/2934.png', country: 'sa' },
  'Al Shabab': { logo: 'https://media.api-sports.io/football/teams/2936.png', country: 'sa' },
  'Al Taawoun': { logo: 'https://media.api-sports.io/football/teams/2937.png', country: 'sa' },
  'Al Fateh': { logo: 'https://media.api-sports.io/football/teams/2938.png', country: 'sa' },
  'Al Raed': { logo: 'https://media.api-sports.io/football/teams/2939.png', country: 'sa' },
  'Al Qadisiyah': { logo: 'https://media.api-sports.io/football/teams/2953.png', country: 'sa' },
  'Al Akhdoud': { logo: 'https://media.api-sports.io/football/teams/2954.png', country: 'sa' },
  'Al Orubah': { logo: 'https://media.api-sports.io/football/teams/2955.png', country: 'sa' },
  'Al Kholood': { logo: 'https://media.api-sports.io/football/teams/2956.png', country: 'sa' },
  'Persepolis': { logo: 'https://media.api-sports.io/football/teams/1022.png', country: 'ir' },
  'Esteghlal': { logo: 'https://media.api-sports.io/football/teams/1023.png', country: 'ir' },
  'Tractor': { logo: 'https://media.api-sports.io/football/teams/1024.png', country: 'ir' },
  'Sepahan': { logo: 'https://media.api-sports.io/football/teams/1025.png', country: 'ir' },
  'Foolad': { logo: 'https://media.api-sports.io/football/teams/1026.png', country: 'ir' },
  'Zob Ahan': { logo: 'https://media.api-sports.io/football/teams/1027.png', country: 'ir' },
  'Al Ahly': { logo: 'https://media.api-sports.io/football/teams/996.png', country: 'eg' },
  'Zamalek': { logo: 'https://media.api-sports.io/football/teams/997.png', country: 'eg' },
  'Ismaily': { logo: 'https://media.api-sports.io/football/teams/998.png', country: 'eg' },
  'Al Masry': { logo: 'https://media.api-sports.io/football/teams/999.png', country: 'eg' },
  'ENPPI': { logo: 'https://media.api-sports.io/football/teams/1000.png', country: 'eg' },
  'Pyramids': { logo: 'https://media.api-sports.io/football/teams/1001.png', country: 'eg' },
  'Al Ittihad': { logo: 'https://media.api-sports.io/football/teams/1002.png', country: 'eg' },
  'Ghazl El Mahalla': { logo: 'https://media.api-sports.io/football/teams/1003.png', country: 'eg' },
  'El Gouna': { logo: 'https://media.api-sports.io/football/teams/1004.png', country: 'eg' },
  'Ceramica Cleopatra': { logo: 'https://media.api-sports.io/football/teams/1005.png', country: 'eg' },
  'National Bank': { logo: 'https://media.api-sports.io/football/teams/1006.png', country: 'eg' },
  'Modern Sport': { logo: 'https://media.api-sports.io/football/teams/1007.png', country: 'eg' },
  'Tala\'ea El Gaish': { logo: 'https://media.api-sports.io/football/teams/1008.png', country: 'eg' },
  'Pharco': { logo: 'https://media.api-sports.io/football/teams/1009.png', country: 'eg' },
  'Cleopatra': { logo: 'https://media.api-sports.io/football/teams/1010.png', country: 'eg' },
  'Dakhleya': { logo: 'https://media.api-sports.io/football/teams/1011.png', country: 'eg' },
  'Smouha': { logo: 'https://media.api-sports.io/football/teams/1012.png', country: 'eg' },
  'Al Mokawloon': { logo: 'https://media.api-sports.io/football/teams/1013.png', country: 'eg' },
  'Wadi Degla': { logo: 'https://media.api-sports.io/football/teams/1014.png', country: 'eg' },
  'Haras El Hodood': { logo: 'https://media.api-sports.io/football/teams/1015.png', country: 'eg' },
  'El Entag El Harby': { logo: 'https://media.api-sports.io/football/teams/1016.png', country: 'eg' },
  'Aswan': { logo: 'https://media.api-sports.io/football/teams/1017.png', country: 'eg' },
  'El Geish': { logo: 'https://media.api-sports.io/football/teams/1018.png', country: 'eg' },
  'Arab Contractors': { logo: 'https://media.api-sports.io/football/teams/1019.png', country: 'eg' },
  'Gazl El Mahalla': { logo: 'https://media.api-sports.io/football/teams/1020.png', country: 'eg' },
  'Petrojet': { logo: 'https://media.api-sports.io/football/teams/1021.png', country: 'eg' },
};

const CLUB_LOGOS = {};
for (const [club, data] of Object.entries(COMMON_CLUBS)) {
  CLUB_LOGOS[club.toLowerCase()] = data.logo;
}

const CLUB_COUNTRIES = {};
for (const [club, data] of Object.entries(COMMON_CLUBS)) {
  CLUB_COUNTRIES[club.toLowerCase()] = data.country;
}

const BASKETBALL_LOGOS = {};
const BASKETBALL_COUNTRIES = {};
for (const [team, data] of Object.entries(BASKETBALL_TEAMS)) {
  BASKETBALL_LOGOS[team.toLowerCase()] = data.logo;
  BASKETBALL_COUNTRIES[team.toLowerCase()] = data.country;
}

function normalizeTeamName(name) {
  return name
    .replace(/\s*FC\b/gi, '')
    .replace(/\s*CF\b/gi, '')
    .replace(/\s*SC\b/gi, '')
    .replace(/\s*AC\b/gi, '')
    .replace(/\s*AS\b/gi, '')
    .replace(/\s*SS\b/gi, '')
    .replace(/\s*SK\b/gi, '')
    .replace(/\s*FK\b/gi, '')
    .replace(/\s*BK\b/gi, '')
    .replace(/\s*IF\b/gi, '')
    .replace(/\s*FF\b/gi, '')
    .replace(/\s*United\b/gi, '')
    .replace(/\s*City\b/gi, '')
    .replace(/\s*Real\b/gi, '')
    .replace(/\s*Club\b/gi, '')
    .replace(/\s*Athletic\b/gi, '')
    .replace(/\s*Wanderers\b/gi, '')
    .replace(/\s*Rovers\b/gi, '')
    .replace(/\s*Al\s*/gi, '')
    .replace(/\s*El\s*/gi, '')
    .trim()
    .toLowerCase();
}

function findFlagForTeam(teamName) {
  const lower = teamName.toLowerCase();

  for (const [code, names] of Object.entries(COUNTRY_FLAGS)) {
    for (const n of names) {
      if (lower === n.toLowerCase() || lower.includes(n.toLowerCase()) || n.toLowerCase().includes(lower)) {
        return code;
      }
    }
  }

  const normalized = normalizeTeamName(teamName);
  for (const [code, names] of Object.entries(COUNTRY_FLAGS)) {
    for (const n of names) {
      if (normalized === n.toLowerCase() || normalized.includes(n.toLowerCase()) || n.toLowerCase().includes(normalized)) {
        return code;
      }
    }
  }

  return null;
}

function findClubLogo(teamName) {
  const lower = teamName.toLowerCase();
  if (CLUB_LOGOS[lower]) return CLUB_LOGOS[lower];
  if (BASKETBALL_LOGOS[lower]) return BASKETBALL_LOGOS[lower];

  const normalized = normalizeTeamName(teamName);
  if (CLUB_LOGOS[normalized]) return CLUB_LOGOS[normalized];
  if (BASKETBALL_LOGOS[normalized]) return BASKETBALL_LOGOS[normalized];

  for (const [key, logo] of Object.entries(CLUB_LOGOS)) {
    if (lower.includes(key) || key.includes(lower)) return logo;
  }
  for (const [key, logo] of Object.entries(BASKETBALL_LOGOS)) {
    if (lower.includes(key) || key.includes(lower)) return logo;
  }

  return null;
}

function findClubCountry(teamName) {
  const lower = teamName.toLowerCase();
  if (CLUB_COUNTRIES[lower]) return CLUB_COUNTRIES[lower];
  if (BASKETBALL_COUNTRIES[lower]) return BASKETBALL_COUNTRIES[lower];

  const normalized = normalizeTeamName(teamName);
  if (CLUB_COUNTRIES[normalized]) return CLUB_COUNTRIES[normalized];
  if (BASKETBALL_COUNTRIES[normalized]) return BASKETBALL_COUNTRIES[normalized];

  for (const [key, country] of Object.entries(CLUB_COUNTRIES)) {
    if (lower.includes(key) || key.includes(lower)) return country;
  }
  for (const [key, country] of Object.entries(BASKETBALL_COUNTRIES)) {
    if (lower.includes(key) || key.includes(lower)) return country;
  }

  return null;
}

export function isNationalTeamMatch(match) {
  const league = (match.league || '').toLowerCase();

  if (NATIONAL_LEAGUES.some(nl => league.includes(nl.toLowerCase()))) return true;

  if (/friendly/i.test(match.league || '')) return true;
  if (/fifa/i.test(match.league || '')) return true;
  if (/world cup/i.test(match.league || '')) return true;
  if (/nations league/i.test(match.league || '')) return true;
  if (/euro\s/i.test(match.league || '')) return true;
  if (/copa america/i.test(match.league || '')) return true;
  if (/afcon/i.test(match.league || '')) return true;
  if (/asian cup/i.test(match.league || '')) return true;

  if (league === 'football' || league === 'soccer') {
    const clubIndicators = ['FC', 'CF', 'SC', 'AC', 'AS', 'SS', 'SK', 'FK', 'BK', 'IF', 'FF',
      'United', 'City', 'Real', 'Club', 'Athletic', 'Wanderers', 'Rovers', 'Al ', 'El '];
    const homeIsClub = clubIndicators.some(w => match.homeTeam?.includes(w));
    const awayIsClub = clubIndicators.some(w => match.awayTeam?.includes(w));
    if (homeIsClub || awayIsClub) return false;
  }

  return false;
}

export function getTeamFlagCode(teamName, league) {
  if (isNationalTeamMatch({ league, homeTeam: teamName })) {
    return findFlagForTeam(teamName);
  }
  return null;
}

export function getFlagUrl(countryCode) {
  if (!countryCode) return null;
  return `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`;
}

export function getTeamLogo(match, team) {
  const isHome = team === 'home';
  const logo = isHome ? match._homeLogo : match._awayLogo;
  if (logo && logo.startsWith('http')) return logo;
  return null;
}

export function getTeamDisplay(match, team) {
  const isHome = team === 'home';
  const teamName = isHome ? match.homeTeam : match.awayTeam;
  const logo = getTeamLogo(match, team);
  const isNational = isNationalTeamMatch(match);
  const flagCode = isNational ? findFlagForTeam(teamName) : null;
  const flagUrl = flagCode ? getFlagUrl(flagCode) : null;

  if (!isNational && !logo) {
    const clubLogo = findClubLogo(teamName);
    if (clubLogo) {
      const clubCountry = findClubCountry(teamName);
      const clubFlagCode = clubCountry || findFlagForTeam(teamName);
      const clubFlagUrl = clubFlagCode ? getFlagUrl(clubFlagCode) : null;
      return {
        name: teamName,
        logo: clubLogo,
        flagUrl: clubFlagUrl,
        isNational: false,
        countryCode: clubCountry || clubFlagCode,
        initials: teamName?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '??',
      };
    }
  }

  return {
    name: teamName,
    logo: logo,
    flagUrl: flagUrl,
    isNational: isNational,
    countryCode: flagCode,
    initials: teamName?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '??',
  };
}
