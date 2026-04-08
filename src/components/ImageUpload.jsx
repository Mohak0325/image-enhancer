const ImageUpload = (props) => {
    const imageHandler = (e) => {
        const file = e.target.files[0];

        if(file) {
            props.uploadImageHandler(file);
        }
    }

    return (

        <>
        <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl">
            <label
                htmlFor="file-upload"
                className="w-full cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 transition-colors"
            >
                <input type="file" id="file-upload" className="hidden"  onChange={imageHandler}/>
                <span className="text-gray-500 text-lg font-medium">Click and drag to upload an image</span>
            </label>

        </div>
        </>
    )
}

export default ImageUpload;