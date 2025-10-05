import { useState } from 'react';
import ImageUpload from '../ImageUpload';

export default function ImageUploadExample() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  return (
    <div className="p-6">
      <ImageUpload
        label="Model Image"
        description="Upload a photo of your model"
        onImageSelect={setSelectedImage}
        selectedImage={selectedImage}
      />
    </div>
  );
}
