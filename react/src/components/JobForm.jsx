import React, { useState } from 'react';
import './JobForm.css';

// Preset SVG logos matching the backend database seeding
const amazonLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="black"/><g transform="translate(14, 12) scale(0.72)"><path d="M48 25c-8 0-14 4-16 10l6 3c2-4 5-6 9-6 6 0 10 3 10 10v2c-2 0-5 0-8 1-8 1-13 5-13 12 0 6 4 10 10 10 6 0 9-3 11-7h1l1 6h7V44c0-12-7-19-18-19zm8 26c0 5-4 9-9 9-4 0-6-2-6-5 0-4 3-6 8-7 2 0 5 0 7 1v2z" fill="white"/><path d="M22 75c20 12 43 12 60 0" stroke="%23FF9900" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M78 70l4 8-8-2" stroke="%23FF9900" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const googleLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="white" stroke="%23E0E0E0" stroke-width="1"/><g transform="translate(26, 26)"><path fill="%23EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="%234285F4" d="M46.5 24c0-1.6-.15-3.16-.42-4.69H24v8.89h12.66c-.55 2.94-2.2 5.43-4.7 7.11l7.3 5.66C43.5 36.88 46.5 31.02 46.5 24z"/><path fill="%23FBBC05" d="M10.54 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.98-6.19z"/><path fill="%2334A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.3-5.66c-2.03 1.36-4.63 2.17-8.59 2.17-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></g></svg>`;
const dribbbleLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%23EA4C89"/><g transform="translate(20, 20) scale(0.6)" fill="white"><path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm37.2 24.3c1.3 1.8 2.4 3.8 3.3 5.9-6-1.5-13.9-1.6-22-.2-.7-1.8-1.5-3.6-2.4-5.4 9-4 17.3-2.5 21.1-.3zM50 6c3.9 0 7.7.8 11.1 2.2-3-3.1-9.7-4.5-17.5-2-.9 2.1-1.7 4.4-2.4 6.7-3.6-1.1-7.1-2.7-10.2-4.7 5.3-1.4 12.5-2.2 19-2.2zm-25.5 7.4c2.8 2 5.9 3.5 9.3 4.4-3.2 9.8-6 20.3-7.7 30.9-4.8-2.1-8.8-5-12-8.6 1.9-11.5 5.9-21.2 10.4-26.7zM10.7 51.4c3 3.5 6.9 6.2 11.3 8-1 7-1.3 13.9-1 20.4-6.9-4.7-11.7-12.4-12.6-21.1zm35.8 31.8c-4.7 0-9.2-.9-13.3-2.4.3-5.9.7-12.2 1.7-18.7 5.2 1.7 11 2.6 17.1 2.9 2.6 7.5 5.8 14.5 9.3 20.5-4.3 3.1-9.4 5-14.8 5zm20.9-8.6c-3.2-5.7-6.2-12.1-8.6-19.1 7.4-.5 14.7-.2 21.3 1 1 1.9 1.7 4 2.2 6.2-3.8-3.4-9.4-5.7-14.9-7.6z"/></g></svg>`;
const figmaLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%231E1E1E"/><g transform="translate(35, 20) scale(1.0)"><path fill="%23F24E1E" d="M15 0H7.5A7.5 7.5 0 0 0 7.5 15H15Z"/><circle fill="%23FF7262" cx="22.5" cy="7.5" r="7.5"/><path fill="%23A259FF" d="M15 15H7.5A7.5 7.5 0 0 0 7.5 30H15Z"/><circle fill="%231ABC9C" cx="22.5" cy="22.5" r="7.5"/><path fill="%230ACF83" d="M7.5 30A7.5 7.5 0 0 0 15 37.5V30Z"/></g></svg>`;
const airbnbLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="white" stroke="%23E0E0E0" stroke-width="1"/><g transform="translate(18, 18) scale(0.64)"><path fill="%23FF5A5F" d="M50 24c-2.3 0-4.3 1.2-5.4 3.2L27.4 58.7c-.8 1.4-1 3-.7 4.5.3 1.5 1.2 2.9 2.5 3.7 1.3.8 2.9.9 4.4.6 1.5-.3 2.7-1.3 3.4-2.7l3.8-7.3c1.3-2.5 3.9-4.1 6.8-4.1s5.5 1.6 6.8 4.1l3.8 7.3c.7 1.4 1.9 2.4 3.4 2.7 1.5 0.3 3.1.2 4.4-.6 1.3-.8 2.2-2.2 2.5-3.7.3-1.5.1-3.1-.7-4.5L55.4 27.2C54.3 25.2 52.3 24 50 24zm0 6c.9 0 1.7.5 2.1 1.3l17.2 31.5c.3.5.3 1.1.1 1.6s-.6.9-1.2.9c-.3 0-.6-.1-.9-.2l-4.7-9c-2-3.8-6-6.3-10.4-6.3S33.8 52.3 31.8 56l-4.7 9c-.2.4-.5.7-.9.8-.3.1-.6.1-.9.1-.6 0-1.1-.3-1.2-.9-.2-.5-.2-1.1.1-1.6l17.2-31.5c.4-.8 1.2-1.3 2.1-1.3zm0 13c-3.9 0-7 3.1-7 7s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7zm0 4c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z"/></g></svg>`;
const appleLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="black"/><path d="M50 42.1c-.2 8.4 6.8 12.4 7.1 12.6-.1.3-1.1 3.8-3.6 7.4-2.2 3.2-4.4 6.3-8 6.4-3.5.1-4.6-2.1-8.5-2.1-3.9 0-5.2 2-8.5 2.1-3.3.1-5.8-3.4-8-6.6-4.6-6.5-8-18.3-3.3-26.4 2.4-4 6.5-6.5 10.9-6.5 3.3 0 6.5 2.4 8.5 2.4 2 0 5.8-2.8 9.9-2.4 1.7.1 6.6.7 9.8 5.2-2.5 1.6-4.4 4.3-4.6 7.8zm-7.4-18.8c1.7-2.2 3-5.2 2.7-8.2-2.5.1-5.7 1.7-7.4 3.8-1.6 1.9-3 4.9-2.7 7.9 2.8.2 5.7-1.5 7.4-3.5z" fill="white" transform="translate(1, 0)"/></svg>`;

const presetLogos = [
  { name: 'Google', value: googleLogo },
  { name: 'Amazon', value: amazonLogo },
  { name: 'Apple', value: appleLogo },
  { name: 'Figma', value: figmaLogo },
  { name: 'Airbnb', value: airbnbLogo },
  { name: 'Dribbble', value: dribbbleLogo },
];

const JobForm = ({ onClose, onSubmit }) => {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [postedTime, setPostedTime] = useState('Just now');
  const [selectedLogo, setSelectedLogo] = useState(googleLogo);
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    if (!company.trim()) tempErrors.company = 'Company name is required';
    if (!role.trim()) tempErrors.role = 'Job role is required';
    if (!salary.trim()) tempErrors.salary = 'Salary is required (e.g., $120/hr)';
    if (!location.trim()) tempErrors.location = 'Location is required (e.g., Noida, India)';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Split comma-separated tags and clean them
    const tags = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    // If no tags provided, supply defaults
    if (tags.length === 0) {
      tags.push('Full-Time', 'Remote');
    }

    // Determine which logo to use
    const finalLogo = customLogoUrl.trim() ? customLogoUrl.trim() : selectedLogo;

    const jobData = {
      company: company.trim(),
      role: role.trim(),
      salary: salary.trim(),
      location: location.trim(),
      tags,
      postedTime: postedTime.trim(),
      logo: finalLogo,
    };

    onSubmit(jobData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content animate-in">
        <div className="modal-header">
          <h2>Create Job Post</h2>
          <button className="close-btn" onClick={onClose}>
            <i className="ri-close-line"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-group">
            <label htmlFor="company">Company Name*</label>
            <input
              type="text"
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google, Stripe"
              className={errors.company ? 'input-error' : ''}
            />
            {errors.company && <span className="error-text">{errors.company}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="role">Job Role / Title*</label>
              <input
                type="text"
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className={errors.role ? 'input-error' : ''}
              />
              {errors.role && <span className="error-text">{errors.role}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="salary">Salary Range / Rate*</label>
              <input
                type="text"
                id="salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. $120/hr, $150-180k"
                className={errors.salary ? 'input-error' : ''}
              />
              {errors.salary && <span className="error-text">{errors.salary}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="location">Location*</label>
              <input
                type="text"
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bangalore, India"
                className={errors.location ? 'input-error' : ''}
              />
              {errors.location && <span className="error-text">{errors.location}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="postedTime">Posted Time</label>
              <input
                type="text"
                id="postedTime"
                value={postedTime}
                onChange={(e) => setPostedTime(e.target.value)}
                placeholder="e.g. Just now, 2 days ago"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (Comma-separated)</label>
            <input
              type="text"
              id="tags"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. Full-Time, Remote, Senior Level"
            />
            <span className="helper-text">Add multiple tags separated by commas.</span>
          </div>

          <div className="form-group">
            <label>Select Company Logo</label>
            <div className="preset-logos-grid">
              {presetLogos.map((logo, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`preset-logo-card ${selectedLogo === logo.value && !customLogoUrl ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedLogo(logo.value);
                    setCustomLogoUrl('');
                  }}
                >
                  <img src={logo.value} alt={logo.name} />
                  <span>{logo.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="customLogo">Or Custom Logo URL</label>
            <input
              type="text"
              id="customLogo"
              value={customLogoUrl}
              onChange={(e) => setCustomLogoUrl(e.target.value)}
              placeholder="e.g. https://example.com/logo.png (overrides selection)"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Job Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
