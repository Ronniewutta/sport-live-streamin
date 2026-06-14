# Football Live Streaming Website

A full-stack football live streaming website built with Next.js, TypeScript, and Tailwind CSS. This project provides live football matches, schedules, and video streaming capabilities.

## Features

- 🎯 **Live Football Streaming**: Watch live football matches with multiple stream options
- 📅 **Match Schedules**: View upcoming and past matches with detailed information
- 🎮 **Video Player**: Integrated video player for seamless streaming experience
- 🔍 **Smart Filtering**: Filter matches by status (All, Live, Finished, Upcoming)
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful dark theme with smooth animations and transitions
- 🌐 **Multi-Sport Support**: Football, Basketball, Tennis, and more

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **API**: Sport Streaming API (RapidAPI)

## Project Structure

```
football-streaming/
├── app/
│   ├── api/
│   │   └── streams/
│   │       └── route.ts          # API route for fetching streams
│   ├── football/
│   │   └── page.tsx              # Football matches page
│   ├── basketball/
│   │   └── page.tsx              # Basketball matches page
│   ├── tennis/
│   │   └── page.tsx              # Tennis matches page
│   ├── page.tsx                  # Home page with live matches
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── types/
│   └── index.ts                  # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd football-streaming
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## API Integration

The project integrates with the Sport Streaming API (RapidAPI) to fetch live football matches and streaming data.

### API Configuration

The API key is already configured in the project. If you need to update it:

1. Open `app/api/streams/route.ts`
2. Update the `x-rapidapi-key` header with your new API key

### API Endpoints

- **Base URL**: `https://sport-streaming-api.p.rapidapi.com`
- **Endpoint**: `/streams/{matchId}`
- **Headers**:
  - `Content-Type: application/json`
  - `x-rapidapi-host: sport-streaming-api.p.rapidapi.com`
  - `x-rapidapi-key: YOUR_API_KEY`

## Features Overview

### Live Matches
- Real-time match updates
- Live score display
- Multiple stream quality options
- Status indicators (LIVE, Finished, Upcoming)

### Match Filtering
- Filter by match status
- Sort by date and time
- Search functionality (coming soon)

### Video Streaming
- Multiple stream sources
- Quality selection (HD, SD, etc.)
- Direct stream links
- New tab opening for seamless playback

### Responsive Design
- Mobile-first approach
- Touch-friendly interface
- Adaptive layouts
- Dark mode optimized

## Customization

### Adding New Sports

1. Create a new page in `app/[sport]/page.tsx`
2. Update the navigation in `app/page.tsx`
3. Add sport-specific styling if needed

### Modifying API Integration

1. Update `app/api/streams/route.ts` with new API endpoints
2. Modify type definitions in `types/index.ts`
3. Update frontend components to handle new data structures

### Styling

The project uses Tailwind CSS for styling. You can customize the theme by modifying:

- `app/globals.css` - Global styles and animations
- `tailwind.config.ts` - Tailwind configuration
- Component files - Individual component styling

## Troubleshooting

### API Key Issues
- Ensure your API key is valid and has sufficient quota
- Check that the API endpoint is accessible
- Verify your RapidAPI subscription status

### Build Issues
- Clear the Next.js cache: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Check Node.js version compatibility

### Streaming Issues
- Ensure you have a stable internet connection
- Try different stream quality options
- Check if the stream source is accessible

## License

This project is for educational purposes only. Please ensure you have the right to stream the content and comply with all applicable laws and regulations.

## Support

For issues or questions:
- Email: info@footballlive.com
- GitHub Issues: [Project Repository]

## Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Sport Streaming API for providing the streaming data

---

Built with ❤️ using Next.js and TypeScript