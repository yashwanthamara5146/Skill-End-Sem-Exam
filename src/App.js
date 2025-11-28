import React, { useState, useEffect } from 'react';
import './App.css'; // We will use this for basic styling later

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Requirement: Use local storage
  // 1. When the app loads, check if an image is already saved
  useEffect(() => {
    const savedImage = localStorage.getItem("profile-picture");
    if (savedImage) {
      setSelectedImage(savedImage);
    }
  }, []);

  // Requirement: Add a file upload button & Show preview
  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      // We need to convert the file to a "Base64 string" to show it
      // and to save it in Local Storage.
      const reader = new FileReader();
      
      reader.onloadend = () => {
        // Set state to update the preview immediately
        setSelectedImage(reader.result);
        
        // Save to local storage so it persists on refresh
        localStorage.setItem("profile-picture", reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  // Optional helper to clear the image
  const handleRemove = () => {
    setSelectedImage(null);
    localStorage.removeItem("profile-picture");
  };

  return (
    <div className="App">
      <h1>Profile Picture Upload</h1>

      <div className="upload-container">
        {/* Requirement: File upload button */}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
          id="fileInput"
        />

        {/* Requirement: Show selected image as preview */}
        <div className="preview-area">
          {selectedImage ? (
            <div className="image-wrapper">
              <img 
                src={selectedImage} 
                alt="Profile Preview" 
                className="profile-preview" 
              />
              <button onClick={handleRemove} className="remove-btn">
                Remove Image
              </button>
            </div>
          ) : (
            <p>No image selected</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;