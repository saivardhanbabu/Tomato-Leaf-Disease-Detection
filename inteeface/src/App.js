import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const diseaseInfo = {
  'Healthy': {
    description: 'The leaf is healthy and does not show any signs of disease.',
    precautions: 'No special precautions needed. Maintain regular plant care and monitoring.'
  },
  'Bacterial Spot': {
    description: 'Bacterial spot causes dark, water-soaked spots on leaves, often leading to leaf drop.',
    precautions: 'Use copper-based fungicides, avoid overhead watering, and remove infected leaves.'
  },
  'Early_Blight': {
    description: 'Early blight appears as concentric rings on older leaves, leading to defoliation.',
    precautions: 'Apply fungicides, rotate crops, and ensure proper spacing between plants to improve air circulation.'
  },
  'Late_blight': {
    description: 'Late blight causes large, dark lesions on leaves and stems, spreading rapidly.',
    precautions: 'Use resistant varieties, apply fungicides, and remove affected plants immediately.'
  },
  'Leaf Mold': {
    description: 'Leaf Mold appears as white, powdery spots on leaves, reducing photosynthesis.',
    precautions: 'Ensure good air circulation, apply sulfur-based fungicides, and avoid excessive nitrogen fertilization.'
  }
};

function App() {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [annotatedImage, setAnnotatedImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!image) return;

    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await axios.post('http://127.0.0.1:5001/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data.predictions);
      setAnnotatedImage(`data:image/jpeg;base64,${response.data.annotated_image}`);
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('There was an error uploading the file. Please try again.');
    }
  };

  return (
    <div className="container-fluid p-3" style={{ backgroundColor: 'rgb(245, 245, 245)' }}>
      <h1 className='text-center p-3' style={{ backgroundColor: 'rgb(218, 237, 247)', fontFamily: 'inherit' }}>
        Tomato Leaf Disease Predictor
      </h1>
      <div className="row justify-content-center">
        <div className="col-lg-5 col-md-6 col-sm-12 text-center">
          <img
            src="https://png.pngtree.com/png-vector/20240326/ourlarge/pngtree-farmer-trellising-tomato-vegetables-on-farm-png-image_12206920.png"
            className="img-fluid mt-3"
            alt="Farmer with tomatoes"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </div>
        <div className='col-lg-5 col-md-6 col-sm-12 p-3 mt-3' style={{ backgroundColor: 'rgb(218,237,247)', border: '2px solid grey', borderRadius: '10px' }}>
          <input className="form-control my-3" type="file" accept="image/*" onChange={handleImageChange} />
          <button className="btn btn-success w-100" onClick={handleUpload}>Upload Image</button>
          <div className="mt-4 text-center">
            {imagePreview ? (
              <img
                src={annotatedImage || imagePreview}
                alt="Uploaded Preview"
                className="img-fluid rounded border border-dark mb-3"
                style={{ maxWidth: '100%', maxHeight: '300px' }}
              />
            ) : (
              <h5 className='text-muted'>No Image Uploaded. Please Upload an Image of a Tomato Leaf to Predict the Disease</h5>
            )}
          </div>
        </div>
      </div>
     {result && (
  <div className='row justify-content-center mt-4'>
    <div className='col-lg-8 col-md-10 col-sm-12 p-3 rounded border border-dark shadow' style={{ backgroundColor: 'rgb(218, 237, 247)' }}>
      {result.length === 0 ? (
        <h4 className='text-danger text-center'>
          No tomato leaf detected. Please upload a clear image of a tomato leaf.
        </h4>
      ) : (
        <>
          <h4 className='text-danger'>Prediction:</h4>
          <p className='fw-bold'>{result[0].prediction}</p>
          <h4 className='text-danger'>Bounding Box:</h4>
          <p>{JSON.stringify(result[0].bounding_box)}</p>
          {diseaseInfo[result[0].prediction] && (
            <div className='mt-3 p-3 rounded border border-dark' style={{ backgroundColor: 'rgb(255, 255, 240)' }}>
              <h4 className='text-primary'>Disease Information:</h4>
              <p>{diseaseInfo[result[0].prediction].description}</p>
              <h4 className='text-primary'>Precautions:</h4>
              <p>{diseaseInfo[result[0].prediction].precautions}</p>
            </div>
          )}
        </>
      )}
    </div>
  </div>
)}

    </div>
  );
}

export default App;