import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { 
  Image, 
  X, 
  Users, 
  Info, 
  Globe,
  Lock,
  Shield,
  Tag,
  Plus,
  CheckCircle2
} from "lucide-react";
import { GroupVisibility, CreateGroupParams, UpdateGroupParams } from "@/types/group";

// Form validation schema
const groupFormSchema = z.object({
  name: z.string().min(3, "Group name must be at least 3 characters").max(100, "Group name cannot exceed 100 characters"),
  description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description cannot exceed 500 characters"),
  category: z.string().min(1, "Category is required"),
  department: z.string().optional(),
  visibility: z.nativeEnum(GroupVisibility),
  isOfficial: z.boolean().optional()
});

type GroupFormValues = z.infer<typeof groupFormSchema>;

interface GroupFormProps {
  initialValues?: Partial<GroupFormValues> & { coverImage?: string, tags?: string[] };
  onSubmit: (data: CreateGroupParams | UpdateGroupParams) => void;
  isLoading?: boolean;
  categories: string[];
  departments: string[];
}

const GroupForm = React.memo(({
  initialValues,
  onSubmit,
  isLoading = false,
  categories,
  departments
}: GroupFormProps) => {
  // Form setup
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    setValue,
    watch
  } = useForm<GroupFormValues>({
    defaultValues: {
      name: initialValues?.name || "",
      description: initialValues?.description || "",
      category: initialValues?.category || categories[0],
      department: initialValues?.department || "",
      visibility: initialValues?.visibility || GroupVisibility.PUBLIC,
      isOfficial: initialValues?.isOfficial || false
    }
  });

  // State for tags and cover image
  const [tags, setTags] = useState<string[]>(initialValues?.tags || []);
  const [newTag, setNewTag] = useState("");
  const [coverImage, setCoverImage] = useState<string | undefined>(initialValues?.coverImage);
  const [imagePreview, setImagePreview] = useState<string | undefined>(initialValues?.coverImage);

  // Watch current visibility value
  const currentVisibility = watch("visibility");

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Convert to base64 for preview
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        setImagePreview(result);
        // In a real app, you'd upload the file to a server and get a URL
        // For now, just use the data URL for demo purposes
        setCoverImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle adding tags
  const handleAddTag = () => {
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setNewTag("");
    }
  };

  // Handle removing tags
  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  // Handle form submission
  const processSubmit = (data: GroupFormValues) => {
    onSubmit({
      ...data,
      tags,
      coverImage
    });
  };

  return (
    <form onSubmit={handleSubmit(processSubmit)} className="space-y-6">
      {/* Cover Image Upload */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Cover Image
        </label>
        <div className="flex items-center">
          <div className="relative w-full h-40 bg-gray-100 dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex justify-center items-center overflow-hidden">
            {imagePreview ? (
              <div className="relative w-full h-full">
                <img 
                  src={imagePreview} 
                  alt="Cover preview" 
                  className="w-full h-full object-cover"
                />
                <button 
                  type="button"
                  onClick={() => {
                    setCoverImage(undefined);
                    setImagePreview(undefined);
                  }}
                  className="absolute top-2 right-2 p-1 bg-white dark:bg-gray-800 rounded-full shadow hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
                  aria-label="Remove image"
                >
                  <X size={16} className="text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            ) : (
              <div className="text-center p-4">
                <Image size={36} className="mx-auto text-gray-400" />
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Upload a cover image for your group
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Recommended: 1200 x 300 pixels
                </p>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              title="Upload cover image"
            />
          </div>
        </div>
      </div>

      {/* Group Name */}
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Group Name *
        </label>
        <input
          type="text"
          id="name"
          {...register("name")}
          className={`w-full px-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
            errors.name ? "border-red-500 focus:ring-red-200 dark:focus:ring-red-800" : "border-gray-300 focus:ring-primary-200 dark:focus:ring-primary-800"
          }`}
          placeholder="Enter group name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Description *
        </label>
        <textarea
          id="description"
          rows={4}
          {...register("description")}
          className={`w-full px-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
            errors.description ? "border-red-500 focus:ring-red-200 dark:focus:ring-red-800" : "border-gray-300 focus:ring-primary-200 dark:focus:ring-primary-800"
          }`}
          placeholder="Describe what this group is about"
        ></textarea>
        {errors.description && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description.message}</p>
        )}
      </div>

      {/* Category & Department */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Category *
          </label>
          <select
            id="category"
            {...register("category")}
            className={`w-full px-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
              errors.category ? "border-red-500 focus:ring-red-200 dark:focus:ring-red-800" : "border-gray-300 focus:ring-primary-200 dark:focus:ring-primary-800"
            }`}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.category.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="department" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Department (Optional)
          </label>
          <select
            id="department"
            {...register("department")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50 focus:ring-primary-200 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-primary-800"
          >
            <option value="">No department</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tags
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, index) => (
            <div 
              key={index}
              className="flex items-center px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
            >
              <span className="text-sm text-gray-700 dark:text-gray-300">{tag}</span>
              <button 
                type="button" 
                onClick={() => handleRemoveTag(tag)}
                className="ml-1 text-gray-500 hover:text-red-500 focus:outline-none"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTag();
              }
            }}
            className="flex-grow px-4 py-2 border border-gray-300 rounded-l-md shadow-sm focus:ring focus:ring-opacity-50 focus:ring-primary-200 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-primary-800"
            placeholder="Add a tag"
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="px-4 py-2 bg-gray-100 text-gray-700 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600"
          >
            <Plus size={18} />
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Tags help others find your group. Add up to 10 tags.
        </p>
      </div>

      {/* Visibility */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Group Visibility
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div 
            className={`relative border rounded-lg p-4 cursor-pointer ${
              currentVisibility === GroupVisibility.PUBLIC
                ? "border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/30"
                : "border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500"
            }`}
            onClick={() => setValue("visibility", GroupVisibility.PUBLIC)}
          >
            <input
              type="radio"
              id="visibility-public"
              value={GroupVisibility.PUBLIC}
              {...register("visibility")}
              className="sr-only"
            />
            <label htmlFor="visibility-public" className="cursor-pointer">
              <div className="flex items-center">
                <Globe size={20} className="text-green-600 dark:text-green-400" />
                <span className="ml-2 font-medium">Public</span>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Anyone can see and join this group
              </p>
            </label>
            {currentVisibility === GroupVisibility.PUBLIC && (
              <CheckCircle2 size={20} className="absolute top-3 right-3 text-primary-600 dark:text-primary-400" />
            )}
          </div>
          
          <div 
            className={`relative border rounded-lg p-4 cursor-pointer ${
              currentVisibility === GroupVisibility.RESTRICTED
                ? "border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/30"
                : "border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500"
            }`}
            onClick={() => setValue("visibility", GroupVisibility.RESTRICTED)}
          >
            <input
              type="radio"
              id="visibility-restricted"
              value={GroupVisibility.RESTRICTED}
              {...register("visibility")}
              className="sr-only"
            />
            <label htmlFor="visibility-restricted" className="cursor-pointer">
              <div className="flex items-center">
                <Shield size={20} className="text-amber-600 dark:text-amber-400" />
                <span className="ml-2 font-medium">Restricted</span>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Anyone can see but joining requires approval
              </p>
            </label>
            {currentVisibility === GroupVisibility.RESTRICTED && (
              <CheckCircle2 size={20} className="absolute top-3 right-3 text-primary-600 dark:text-primary-400" />
            )}
          </div>
          
          <div 
            className={`relative border rounded-lg p-4 cursor-pointer ${
              currentVisibility === GroupVisibility.PRIVATE
                ? "border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/30"
                : "border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500"
            }`}
            onClick={() => setValue("visibility", GroupVisibility.PRIVATE)}
          >
            <input
              type="radio"
              id="visibility-private"
              value={GroupVisibility.PRIVATE}
              {...register("visibility")}
              className="sr-only"
            />
            <label htmlFor="visibility-private" className="cursor-pointer">
              <div className="flex items-center">
                <Lock size={20} className="text-red-600 dark:text-red-400" />
                <span className="ml-2 font-medium">Private</span>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Only members can see content and by invitation only
              </p>
            </label>
            {currentVisibility === GroupVisibility.PRIVATE && (
              <CheckCircle2 size={20} className="absolute top-3 right-3 text-primary-600 dark:text-primary-400" />
            )}
          </div>
        </div>
      </div>

      {/* Official Group Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="isOfficial"
          {...register("isOfficial")}
          className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
        />
        <label htmlFor="isOfficial" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
          This is an official campus group
        </label>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-primary-600 text-white font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
              <span>Saving...</span>
            </div>
          ) : (
            <span>{initialValues?.name ? "Update Group" : "Create Group"}</span>
          )}
        </button>
      </div>
    </form>
  );
});

export default GroupForm;