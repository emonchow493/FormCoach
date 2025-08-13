import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Upload.module.css";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [videoPreview, setVideoPreview] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatus("");
      
      // Create video preview
      if (selectedFile.type.startsWith('video/')) {
        const url = URL.createObjectURL(selectedFile);
        setVideoPreview(url);
      }
    }
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('video/')) {
      setFile(droppedFile);
      setStatus("");
      
      // Create video preview
      const url = URL.createObjectURL(droppedFile);
      setVideoPreview(url);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus("Please select a video file.");
      return;
    }

    setUploading(true);
    setStatus("Uploading video...");
    
    // Simulate upload delay
    setTimeout(() => {
      setUploading(false);
      setStatus("Video uploaded successfully! Starting analysis...");
      
      // Start analysis simulation
      setTimeout(() => {
        startAnalysis();
      }, 1000);
    }, 2000);
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setStatus("Analyzing your form... please wait.");
    
    // Simulate 10-second analysis
    setTimeout(() => {
      setAnalyzing(false);
      setStatus("Analysis complete! Here are your form tips:");
      
      // Show results with fade-in animation
      setTimeout(() => {
        setShowResults(true);
      }, 500);
    }, 10000);
  };

  const resetForm = () => {
    setFile(null);
    setStatus("");
    setUploading(false);
    setAnalyzing(false);
    setShowResults(false);
    setVideoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const mockBenchPressTips = [
    {
      title: "Reduce Excessive Arching",
      description: "Your back arch is too pronounced. Keep your lower back slightly arched but your upper back and glutes firmly on the bench to avoid injury.",
      icon: ""
    },
    {
      title: "Lower the Weight",
      description: "The load appears too heavy, causing instability and reduced control. Lower the weight to a manageable level for better form.",
      icon: ""
    },
    {
      title: "Increase Range of Motion",
      description: "The bar should lower until it's just above or lightly touching your chest for full activation. Avoid partial reps.",
      icon: ""
    },
    {
      title: "Control the Descent",
      description: "Lower the bar slowly and with control rather than letting it drop quickly.",
      icon: ""
    },
    {
      title: "Grip & Wrist Position",
      description: "Keep wrists straight and grip firm to prevent strain.",
      icon: ""
    }
  ];

  return (
    <div className={styles.upload}>
      <section className={styles["upload-section"]}>
        <h2>Upload Exercise Video</h2>
        <p className={styles["upload-description"]}>
          Upload a short video of your exercise to get AI-powered form feedback.
        </p>
        
        <form className={styles["upload-form"]} onSubmit={handleUpload}>
          <label 
            className={styles["file-drop"]}
            onDrop={handleFileDrop}
            onDragOver={handleDragOver}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp4,.mov,.avi,.mkv,.webm,video/*"
              onChange={handleFileChange}
              disabled={uploading || analyzing}
              style={{ display: "none" }}
            />
            
            {videoPreview ? (
              <div className={styles["video-preview-container"]}>
                <video 
                  src={videoPreview} 
                  controls 
                  className={styles["video-preview"]}
                />
                <div className={styles["file-name"]}>
                  {file?.name}
                </div>
              </div>
            ) : (
              <span>
                {file ? file.name : "Drag & drop or click to select a video"}
              </span>
            )}
          </label>
          
          <button 
            type="submit" 
            className={styles["upload-btn"]} 
            disabled={!file || uploading || analyzing}
          >
            {uploading ? "Uploading..." : analyzing ? "Analyzing..." : "Upload & Analyze"}
          </button>
        </form>

        {/* Status Display */}
        {status && (
          <div className={`${styles.status} ${
            status.startsWith("Error") ? styles.error : 
            status.includes("Working") || status.includes("Analyzing") || status.includes("Uploading") ? styles.loading : 
            styles.success
          }`}>
            {status}
          </div>
        )}

        {/* Loading Spinner during Analysis */}
        {analyzing && (
          <div className={styles["loading-container"]}>
            <div className={styles["loading-spinner"]}></div>
            <p className={styles["loading-text"]}>
              AI is analyzing your form...
            </p>
          </div>
        )}

        {/* Results Section */}
        {showResults && (
          <div className={styles["results-container"]}>
            <h3 className={styles["results-title"]}>
              Form Analysis Results
            </h3>
            
            <div className={styles["tips-grid"]}>
              {mockBenchPressTips.map((tip, index) => (
                <div key={index} className={`${styles["tip-card"]} ${styles[`tip-card-${index}`]}`}>
                  <div className={styles["tip-header"]}>
                    <span className={styles["tip-icon"]}>{tip.icon}</span>
                    <h4 className={styles["tip-title"]}>
                      {tip.title}
                    </h4>
                  </div>
                  <p className={styles["tip-description"]}>
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className={styles["action-buttons"]}>
              <button
                onClick={() => navigate('/chat')}
                className={styles["chat-btn"]}
              >
                Chat with AI Coach
              </button>
              
              <button
                onClick={resetForm}
                className={styles["reset-btn"]}
              >
                Analyze Another Video
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Upload; 