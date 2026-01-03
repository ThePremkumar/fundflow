import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

import { useStateContext } from '../context';
import { useTheme } from '../context/ThemeContext';
import { money } from '../assets';
import { checkIfImage } from '../utils';

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { isDark } = useTheme();
  const { createCampaign, address } = useStateContext();
  const [form, setForm] = useState({
    name: '',
    title: '',
    description: '',
    target: '', 
    deadline: '',
    image: ''
  });

  const handleFormFieldChange = (fieldName, e) => {
    setForm({ ...form, [fieldName]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!address) {
      alert('Please connect your wallet first');
      return;
    }

    checkIfImage(form.image, async (exists) => {
      if(exists) {
        setIsLoading(true)
        try {
          await createCampaign({ ...form, target: ethers.utils.parseUnits(form.target, 18)})
          navigate('/');
        } catch (error) {
          console.error("Creation failed", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        alert('Provide valid image URL')
        setForm({ ...form, image: '' });
      }
    })
  }

  const cardStyle = {
    background: isDark 
      ? 'linear-gradient(135deg, rgba(26, 26, 36, 0.8) 0%, rgba(19, 19, 26, 0.9) 100%)'
      : 'white',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    borderRadius: '24px',
    overflow: 'hidden'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    background: isDark ? '#0c0c10' : '#f8fafc',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
    color: isDark ? 'white' : '#1e293b',
    outline: 'none',
    fontSize: '14px',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: 600,
    color: isDark ? '#94a3b8' : '#475569',
    marginBottom: '8px'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Loading Overlay */}
      {isLoading && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="spinner" />
            <p style={{ color: 'white', fontWeight: 600, marginTop: '20px' }}>Creating your campaign...</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <button onClick={() => navigate(-1)} style={{
          background: 'transparent',
          border: 'none',
          color: '#64748b',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px'
        }}>
          <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: 0 }}>Create Campaign</h1>
      </div>

      <div style={cardStyle}>
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
          padding: '32px',
          color: 'white'
        }}>
          <h2 style={{ margin: 0, fontSize: '24px' }}>Start Your Campaign</h2>
          <p style={{ opacity: 0.8, margin: '8px 0 0 0' }}>Share your vision and raise funds globally</p>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            <div>
              <label style={labelStyle}>Your Name *</label>
              <input type="text" required value={form.name} onChange={(e) => handleFormFieldChange('name', e)} placeholder="John Doe" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Campaign Title *</label>
              <input type="text" required value={form.title} onChange={(e) => handleFormFieldChange('title', e)} placeholder="Give it a title" style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Campaign Story *</label>
            <textarea required value={form.description} onChange={(e) => handleFormFieldChange('description', e)} placeholder="What's your project about?" rows={6} style={{ ...inputStyle, resize: 'none' }} />
          </div>

          <div style={{
            background: 'rgba(139, 92, 246, 0.1)',
            padding: '24px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <img src={money} alt="" style={{ width: '32px', height: '32px' }} />
            <h4 style={{ color: isDark ? 'white' : '#1e293b', margin: 0 }}>You will receive 100% of the raised amount</h4>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            <div>
              <label style={labelStyle}>Goal Amount (ETH) *</label>
              <input type="number" step="0.01" required value={form.target} onChange={(e) => handleFormFieldChange('target', e)} placeholder="0.1" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>End Date *</label>
              <input type="date" required value={form.deadline} onChange={(e) => handleFormFieldChange('deadline', e)} style={inputStyle} min={new Date().toISOString().split('T')[0]} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Campaign Image URL *</label>
            <input type="url" required value={form.image} onChange={(e) => handleFormFieldChange('image', e)} placeholder="https://..." style={inputStyle} />
          </div>

          {form.image && (
            <div style={{ borderRadius: '16px', overflow: 'hidden', height: '200px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src={form.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}

          <button
            type="submit"
            disabled={!address}
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: address ? 'linear-gradient(135deg, #10b981, #059669)' : '#334155',
              color: 'white',
              fontWeight: 700,
              fontSize: '16px',
              border: 'none',
              cursor: address ? 'pointer' : 'not-allowed',
              transition: 'transform 0.2s',
              marginTop: '16px'
            }}
          >
            {address ? 'Launch Campaign' : 'Connect Wallet to Launch'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateCampaign