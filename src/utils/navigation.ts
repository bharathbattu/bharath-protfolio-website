// Ultimate LinkedIn navigation utility with direct bypass
export const openLinkedInProfile = (): void => {
  const linkedinUrl = 'https://www.linkedin.com/in/battu-bharath-kumar/';
  console.log('openLinkedInProfile called with URL:', linkedinUrl);
  
  // Method 1: Create dynamic HTML page with meta refresh
  try {
    console.log('Attempting window.open method...');
    const newWindow = window.open('', '_blank', 'noopener,noreferrer');
    if (newWindow) {
      console.log('New window opened successfully, writing redirect HTML...');
      newWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta http-equiv="refresh" content="0; url=${linkedinUrl}">
            <title>Redirecting to LinkedIn Profile...</title>
          </head>
          <body>
            <h1>Redirecting to Bharath's LinkedIn Profile...</h1>
            <p>If you are not redirected automatically, <a href="${linkedinUrl}">click here</a>.</p>
            <script>
              console.log('Redirect page loaded, navigating to:', '${linkedinUrl}');
              setTimeout(function() {
                window.location.replace('${linkedinUrl}');
              }, 100);
            </script>
          </body>
        </html>
      `);
      newWindow.document.close();
      console.log('Redirect HTML written successfully');
      return;
    } else {
      console.warn('window.open returned null - popup blocked?');
    }
  } catch (error) {
    console.warn('Meta refresh method failed:', error);
  }
  
  // Method 2: Use top-level window assignment
  try {
    if (window.top) {
      window.top.location.href = linkedinUrl;
      return;
    }
  } catch (error) {
    console.warn('Top window method failed:', error);
  }
  
  // Method 3: Use document.location
  try {
    (document as any).location = linkedinUrl;
    return;
  } catch (error) {
    console.warn('Document location method failed:', error);
  }
  
  // Method 4: Final fallback
  window.location.href = linkedinUrl;
};

// General external link opener (for other social media)
export const openExternalLink = (url: string): void => {
  try {
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!newWindow) {
      window.location.href = url;
    }
  } catch (error) {
    window.location.href = url;
  }
};
