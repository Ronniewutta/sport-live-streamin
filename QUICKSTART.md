# Quick Start Guide

## 🚀 Getting Started

Your football live streaming website is now ready to use!

### 1. Start the Development Server

```bash
cd football-streaming
npm run dev
```

The website will be available at: **http://localhost:3000**

### 2. Access the Website

Open your browser and navigate to:
- **Home Page**: http://localhost:3000
- **Football Page**: http://localhost:3000/football
- **Basketball Page**: http://localhost:3000/basketball
- **Tennis Page**: http://localhost:3000/tennis

## 🎯 Key Features

### Live Streaming
- Click on any "Stream" button to watch live matches
- Multiple quality options available
- Opens in a new tab for seamless playback

### Match Filtering
- **All**: Shows all matches
- **Live**: Shows only live matches with red indicator
- **Finished**: Shows completed matches
- **Upcoming**: Shows scheduled matches

### Responsive Design
- Works on desktop, tablet, and mobile devices
- Touch-friendly interface
- Dark theme optimized for streaming

## 📱 App Download Buttons

The website includes APK and TV app download buttons:
- **APK Download**: For mobile devices
- **TV App**: For smart TVs and streaming devices

## 🔧 Customization

### Change API Key

If you need to update the API key:

1. Open `football-streaming/app/api/streams/route.ts`
2. Find the `x-rapidapi-key` header
3. Replace with your new API key

### Modify Styling

The website uses Tailwind CSS. You can customize:
- Colors in `football-streaming/app/globals.css`
- Layout in component files
- Theme in `football-streaming/tailwind.config.ts`

## 📊 API Integration

The project uses the Sport Streaming API with your provided API key:
- **API Key**: Already configured
- **Endpoint**: `https://sport-streaming-api.p.rapidapi.com/streams/{matchId}`
- **Status**: ✅ Working

## 🐛 Troubleshooting

### Server won't start
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

### API not working
- Check your API key is valid
- Verify your RapidAPI subscription
- Ensure you have internet access

### Streams not loading
- Try different stream quality options
- Check if the stream source is accessible
- Refresh the page

## 📝 Next Steps

1. **Customize the Design**: Modify colors and layout to match your brand
2. **Add More Sports**: Create pages for additional sports
3. **Implement Search**: Add search functionality for matches
4. **User Authentication**: Add login/signup for personalized experience
5. **Push to Production**: Deploy to Vercel, Netlify, or your preferred platform

## 🎉 Enjoy!

Your football live streaming website is now live and ready to use!

For more information, check the full README.md file.