# How to Add Your Video Background

## Step 1: Download Your Video from Google Drive

1. Open the Google Drive link you provided
2. Click the "Download" button to save the video to your computer
3. Rename the video file to `background-video.mp4` (or keep the original name and update the code)

## Step 2: Add Video to Your Project

### Option A: Using the v0 Interface
1. In the v0 chat, click the paperclip icon (📎) to attach files
2. Upload your video file
3. I'll add it to the project's `public` folder

### Option B: Manual Installation (After Downloading ZIP)
1. Download the project ZIP from v0
2. Extract the ZIP file
3. Place your video file in the `public` folder
4. Make sure the filename matches what's in the code: `background-video.mp4`

## Step 3: Video File Naming

The code currently looks for: `/background-video.mp4`

If your video has a different name, you have two options:

1. **Rename your video file** to `background-video.mp4`
2. **Update the code** in `app/page.tsx`:
   \`\`\`tsx
   <source src="/your-video-name.mp4" type="video/mp4" />
   \`\`\`

## Video Requirements

For best performance:
- **Format**: MP4 (H.264 codec recommended)
- **Size**: Keep under 10MB if possible (compress if needed)
- **Resolution**: 1920x1080 or lower
- **Duration**: Shorter loops (10-30 seconds) work better

## Video Optimization Tips

If your video is too large:
1. Use online tools like [HandBrake](https://handbrake.fr/) or [CloudConvert](https://cloudconvert.com/)
2. Reduce resolution to 1280x720
3. Lower the bitrate
4. Trim unnecessary footage

## Troubleshooting

**Video not showing?**
- Check that the file is in the `public` folder
- Verify the filename matches the code
- Check browser console for errors (F12)
- Make sure the video format is MP4

**Video not autoplaying?**
- The video must be muted for autoplay to work (already set in code)
- Some browsers block autoplay - this is normal

**Performance issues?**
- Compress your video to reduce file size
- Consider using a shorter loop
- Test on different devices
