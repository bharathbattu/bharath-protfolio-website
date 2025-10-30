import React from 'react';

const LinkedInTestButton: React.FC = () => {
  const handleLinkedInClick = () => {
    // Test multiple approaches
    console.log('Testing LinkedIn navigation approaches...');
    
    // Approach 1: Direct window.location
    const linkedinUrl = 'https://www.linkedin.com/in/battu-bharath-kumar/';
    
    // Test with document.location
    try {
      document.location.href = linkedinUrl;
      return;
    } catch (error) {
      console.warn('document.location failed:', error);
    }
    
    // Test with window.location.replace
    try {
      window.location.replace(linkedinUrl);
      return;
    } catch (error) {
      console.warn('window.location.replace failed:', error);
    }
    
    // Final fallback
    window.location.href = linkedinUrl;
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-blue-600 text-white p-2 rounded">
      <button onClick={handleLinkedInClick} className="text-sm">
        Test LinkedIn Direct
      </button>
    </div>
  );
};

export default LinkedInTestButton;
