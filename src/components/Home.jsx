import ImageUpload from './ImageUpload';
import ImagePreview from './ImagePreview';
import { useState } from 'react';
import { enhancedImageAPI } from '../utils/enhancedImageApi';

const Home = () => {
    const [loading, setLoading] = useState(false); 
    const [uploadImage, setUploadImage] = useState(null);
    const [enhancedImage, setEnhancedImage] = useState(null);

    const uploadImageHandler = async(file) => {

        setUploadImage(URL.createObjectURL(file));
        setLoading(true);

        try {
            const enhancedURL = await enhancedImageAPI(file);
            setEnhancedImage(enhancedURL);
            setLoading(false);
        }
        catch(error) {
            console.error("Error enhancing image:", error);
            alert("Failed to enhance image. Please try again.");
            setLoading(false);
        }
    }
    return (
        <>
        <ImageUpload uploadImageHandler={uploadImageHandler}/>
        <ImagePreview 
            loading={loading} 
            upload={uploadImage} 
            enhanced={enhancedImage}
        />
        </>
    )
}

export default Home;