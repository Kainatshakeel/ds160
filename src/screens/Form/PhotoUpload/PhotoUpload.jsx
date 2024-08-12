import React, { useState, useEffect } from 'react';
import { Upload, Button, notification } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { saveFormData } from '../../../redux/formSlice/FormSlice';

function App() {
  const [fileList, setFileList] = useState([]);
  const dispatch = useDispatch();
  const uploadedImage = useSelector((state) => state.form.formData.uploadedImage);

  // Log the uploaded image whenever it changes
  useEffect(() => {
    console.log('Stored Uploaded Image:', uploadedImage);
  }, [uploadedImage]);

  const handleChange = (info) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1);
    setFileList(newFileList);
    const file = info.file.originFileObj;
    if (file instanceof Blob) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64Image = reader.result;
        console.log('File read successfully:', file);
        console.log('Base64 Image:', base64Image);
        if (base64Image) {
          dispatch(saveFormData({ uploadedImage: base64Image }));
          console.log('Dispatched formData with Image:', base64Image);
          notification.success({
            message: 'Upload Successful',
            description: 'Your image has been successfully uploaded and stored.',
            placement: 'topRight',
          });
        } else {
          console.error('Base64 Image is undefined!');
        }
      };
  
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
      };
    } else {
      console.error('The uploaded file is not of type Blob.');
    }
  };
  

  return (
    <div className="App">
      <center>
        <Upload
          fileList={fileList}
          onChange={handleChange}
          beforeUpload={() => false} // Prevent auto-upload
          listType="picture"
        >
          <Button icon={<UploadOutlined />}>Upload Image</Button>
        </Upload>
        <br />
        <br />
      </center>
    </div>
  );
}

export default App;



// import React, { useState, useCallback, useEffect } from 'react';
// import { Upload, Button, notification, Modal } from 'antd';
// import { UploadOutlined } from '@ant-design/icons';
// import { useDispatch, useSelector } from 'react-redux';
// import { saveFormData } from '../../../redux/formSlice/FormSlice';
// import ReactCrop from 'react-image-crop';
// import 'react-image-crop/dist/ReactCrop.css';

// function App() {
//   const [fileList, setFileList] = useState([]);
//   const [src, setSrc] = useState(null);
//   const [crop, setCrop] = useState({ aspect: 1 });
//   const [image, setImage] = useState(null);
//   const [cropResult, setCropResult] = useState(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const dispatch = useDispatch();
//   const uploadedImage = useSelector((state) => state.form.formData.uploadedImage);

//   // Log the uploaded image whenever it changes
//   useEffect(() => {
//     console.log('Stored Uploaded Image:', uploadedImage);
//   }, [uploadedImage]);

//   const onImageLoaded = useCallback((img) => {
//     setImage(img);
//   }, []);

//   const onCropComplete = useCallback((crop) => {
//     if (image && crop.width && crop.height) {
//       getCroppedImg(image, crop).then((croppedImageUrl) => {
//         setCropResult(croppedImageUrl);
//       });
//     }
//   }, [image]);

//   const getCroppedImg = (image, crop) => {
//     const canvas = document.createElement('canvas');
//     const scaleX = image.naturalWidth / image.width;
//     const scaleY = image.naturalHeight / image.height;
//     canvas.width = crop.width;
//     canvas.height = crop.height;
//     const ctx = canvas.getContext('2d');

//     const pixelRatio = window.devicePixelRatio;
//     canvas.width = crop.width * pixelRatio;
//     canvas.height = crop.height * pixelRatio;
//     ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
//     ctx.imageSmoothingQuality = 'high';

//     ctx.drawImage(
//       image,
//       crop.x * scaleX,
//       crop.y * scaleY,
//       crop.width * scaleX,
//       crop.height * scaleY,
//       0,
//       0,
//       crop.width,
//       crop.height
//     );

//     return new Promise((resolve) => {
//       canvas.toDataURL('image/jpeg', (base64Image) => {
//         resolve(base64Image);
//       });
//     });
//   };

//   const handleChange = (info) => {
//     let newFileList = [...info.fileList];
//     newFileList = newFileList.slice(-1); 
//     setFileList(newFileList);

//     const file = info.file.originFileObj;
//     if (file instanceof Blob) {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => {
//         setSrc(reader.result);
//         setModalVisible(true);
//       };
//       reader.onerror = (error) => {
//         console.error('Error reading file:', error);
//       };
//     } else {
//       console.error('The uploaded file is not of type Blob.');
//     }
//   };

//   const handleCropConfirm = () => {
//     if (cropResult) {
//       dispatch(saveFormData({ uploadedImage: cropResult }));
//       console.log('Dispatched formData with Image:', cropResult);
//       notification.success({
//         message: 'Upload Successful',
//         description: 'Your image has been successfully cropped and stored.',
//         placement: 'topRight',
//       });
//       setModalVisible(false);
//       setFileList([]); // Clear the file list after upload
//     } else {
//       console.error('No cropped image available!');
//     }
//   };

//   return (
//     <div className="App">
//       <center>
//         <Upload
//           fileList={fileList}
//           onChange={handleChange}
//           beforeUpload={() => false} // Prevent auto-upload
//           listType="picture"
//         >
//           <Button icon={<UploadOutlined />}>Upload Image</Button>
//         </Upload>
//         <br />
//         <br />
//         <Modal
//           visible={modalVisible}
//           title="Crop Image"
//           onOk={handleCropConfirm}
//           onCancel={() => setModalVisible(false)}
//         >
//           {src && (
//             <ReactCrop
//               src={src}
//               crop={crop}
//               onImageLoaded={onImageLoaded}
//               onChange={setCrop}
//               onComplete={onCropComplete}
//             />
//           )}
//           {cropResult && <img alt="Crop result" src={cropResult} style={{ maxWidth: '100%' }} />}
//         </Modal>
//       </center>
//     </div>
//   );
// }

// export default App;
