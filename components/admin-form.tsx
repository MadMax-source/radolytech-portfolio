'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface Technology {
  id: string;
  name: string;
}

interface Feature {
  id: string;
  text: string;
}

export function AdminForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDescription: '',
    category: '',
    technologies: [] as Technology[],
    liveUrl: '',
    githubUrl: '',
    features: [] as Feature[],
    challenges: '',
    duration: '',
    role: '',
  });

  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addTechnology = () => {
    if (techInput.trim()) {
      const newTech: Technology = {
        id: Date.now().toString(),
        name: techInput,
      };
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, newTech],
      }));
      setTechInput('');
    }
  };

  const removeTechnology = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((t) => t.id !== id),
    }));
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      const newFeature: Feature = {
        id: Date.now().toString(),
        text: featureInput,
      };
      setFormData((prev) => ({
        ...prev,
        features: [...prev.features, newFeature],
      }));
      setFeatureInput('');
    }
  };

  const removeFeature = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((f) => f.id !== id),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      if (
        !formData.title ||
        !formData.description ||
        !formData.longDescription ||
        !formData.category
      ) {
        throw new Error('Please fill in all required fields');
      }

      const payload = {
        ...formData,
        imagePreview: imagePreview || '',
      };

      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to upload project');
      }

      setSuccess('Project uploaded successfully!');
      setFormData({
        title: '',
        description: '',
        longDescription: '',
        category: '',
        technologies: [],
        liveUrl: '',
        githubUrl: '',
        features: [],
        challenges: '',
        duration: '',
        role: '',
      });
      setImagePreview('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-card p-6 rounded-lg border">
      {/* Error Message */}
      {error && (
        <div className="p-4 rounded-md bg-destructive/10 border border-destructive/20 text-destructive">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="p-4 rounded-md bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400">
          {success}
        </div>
      )}

      {/* Basic Information */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Basic Information</h2>

        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Project Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter project title"
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            <option value="">Select a category</option>
            <option value="Blockchain">Blockchain</option>
            <option value="Marketing">Marketing</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Web Development">Web Development</option>
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Short Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Brief description (1-2 sentences)"
            rows={2}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>

        <div>
          <label htmlFor="longDescription" className="block text-sm font-medium mb-2">
            Long Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="longDescription"
            name="longDescription"
            value={formData.longDescription}
            onChange={handleInputChange}
            placeholder="Detailed description of the project"
            rows={4}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Project Image</h2>

        <div>
          <label htmlFor="image" className="block text-sm font-medium mb-2">
            Upload Image
          </label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground file:mr-3 file:px-3 file:py-1 file:rounded file:bg-primary file:text-primary-foreground file:cursor-pointer hover:file:bg-primary/90"
          />
          {imagePreview && (
            <div className="mt-3 relative w-32 h-32">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover rounded-md border border-input"
              />
            </div>
          )}
        </div>
      </div>

      {/* Technologies */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Technologies</h2>

        <div className="flex gap-2">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
            placeholder="Add a technology (e.g., React, Node.js)"
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            type="button"
            onClick={addTechnology}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {formData.technologies.map((tech) => (
            <div
              key={tech.id}
              className="flex items-center gap-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
            >
              {tech.name}
              <button
                type="button"
                onClick={() => removeTechnology(tech.id)}
                className="ml-1 hover:text-red-500 transition-colors"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Features</h2>

        <div className="flex gap-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
            placeholder="Add a feature"
            className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            type="button"
            onClick={addFeature}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Add
          </button>
        </div>

        <div className="space-y-2">
          {formData.features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center justify-between bg-secondary text-secondary-foreground p-2 rounded-md text-sm"
            >
              {feature.text}
              <button
                type="button"
                onClick={() => removeFeature(feature.id)}
                className="ml-1 hover:text-red-500 transition-colors"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Additional Information</h2>

        <div>
          <label htmlFor="challenges" className="block text-sm font-medium mb-2">
            Challenges
          </label>
          <textarea
            id="challenges"
            name="challenges"
            value={formData.challenges}
            onChange={handleInputChange}
            placeholder="Describe the challenges faced and how they were overcome"
            rows={3}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="duration" className="block text-sm font-medium mb-2">
              Duration
            </label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              placeholder="e.g., 3 months"
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium mb-2">
              Your Role
            </label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="e.g., Full Stack Developer"
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="liveUrl" className="block text-sm font-medium mb-2">
              Live URL
            </label>
            <input
              type="url"
              id="liveUrl"
              name="liveUrl"
              value={formData.liveUrl}
              onChange={handleInputChange}
              placeholder="https://example.com"
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="githubUrl" className="block text-sm font-medium mb-2">
              GitHub URL
            </label>
            <input
              type="url"
              id="githubUrl"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleInputChange}
              placeholder="https://github.com/username/repo"
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-4 pt-6 border-t">
        <button
          type="reset"
          onClick={() => {
            setFormData({
              title: '',
              description: '',
              longDescription: '',
              category: '',
              technologies: [],
              liveUrl: '',
              githubUrl: '',
              features: [],
              challenges: '',
              duration: '',
              role: '',
            });
            setImagePreview('');
            setError('');
            setSuccess('');
          }}
          className="px-6 py-2 rounded-md border border-input hover:bg-secondary transition-colors"
        >
          Clear
        </button>
        <Button disabled={isLoading} type="submit">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            'Upload Project'
          )}
        </Button>
      </div>
    </form>
  );
}
