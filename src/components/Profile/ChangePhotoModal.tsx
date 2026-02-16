import React, { useRef, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Upload } from 'lucide-react';

interface ChangePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newAvatar: string) => void;
}

const ChangePhotoModal = ({ isOpen, onClose, onSave }: ChangePhotoModalProps) => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setUploadedImage(null);
    onClose();
  };

  const handleSave = () => {
     if (uploadedImage) {
      onSave(uploadedImage);
      handleClose();
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUploadedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-[#141B24]">
        <DialogHeader className="flex flex-row items-center justify-between pb-4">
          <DialogTitle className="text-xl font-semibold text-[#033043] dark:text-white">Change Photo</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mb-4">
              Upload a photo from your device (max 5MB)
            </p>

            <Button
              variant="outline"
              onClick={triggerFileUpload}
              className="w-full border-dashed border-2 h-24 hover:bg-gray-50"
            >
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-6 w-6 text-gray-400" />
                
                <span className="text-sm text-[#033043] dark:text-white">
                  {uploadedImage ? 'Change Photo' : 'Click to upload'}
                </span>
              </div>
            </Button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            
            <p className="text-sm text-[#033043B2] dark:text-[#E8E2D9] mt-4">
              Supported formats: JPG, PNG, GIF
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1"
            >
              Cancel
            </Button>

            <Button
              onClick={handleSave}
              className="flex-1 bg-[#E27E36] hover:bg-[#775841] text-white py-2 rounded-md transition"
              disabled={!uploadedImage}
            >
              Save Photo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ChangePhotoModal
