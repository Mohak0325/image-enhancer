const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;

import axios from 'axios';

export const enhancedImageAPI = async (file) => {
    try{
        const taskId =  await uploadImage(file);

        const enhancedImageData = await pollForEnhancedImage(taskId);
        // console.log("Enhanced image data received:", enhancedImageData);

        return enhancedImageData.image;

    }
    catch(error) {
        console.log("Error in enhancedImageAPI:", error.message);
    }
};

const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image_file', file);
    formData.append('scale', '2');

    const {data} = await axios.post(`${BASE_URL}api/tasks/visual/scale`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'X-API-KEY': API_KEY,
        },
    });

    if(!data?.data?.task_id) {
        throw new Error("Failed to upload image! No task_id returned from API");
    }
    return data.data.task_id;
}

const fetchEnhancedImage = async (taskId)  => {
    const {data} = await axios.get(`${BASE_URL}api/tasks/visual/scale/${taskId}`, {
        headers: {
            'X-API-KEY': API_KEY,   
        },
    });

    if(data.status == 200 && data?.data) {
        return data.data;
    }
    else {
        throw new Error("Image enhancement not completed or failed!");
    }
}


const pollForEnhancedImage = async (taskId , retries = 0) => {
    const res = fetchEnhancedImage(taskId);

    if(res.state === 4) {
        console.log("Processing...");

        if(retries >= 15) {
            throw new Error("Max Retries Reached, Try again later");
        }

        await new Promise((resolve) => setTimeout(resolve, 2000));
        return pollForEnhancedImage(taskId, retries+1);
    }
    return res;
}
