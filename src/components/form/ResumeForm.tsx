'use client';

import { useResume } from '@/store/resume-context';
import TiptapWrapper from '@/components/editor/TiptapWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import FormSections from '@/components/form/FormSections';
import PhotoUpload from '@/components/form/PhotoUpload';
import ResumeSettings from '@/components/form/ResumeSettings';

export default function ResumeForm() {
  const { state, dispatch } = useResume();
  const doc = state.document;

  const updatePersonal = (field: string, value: string) => {
    dispatch({ type: 'UPDATE_PERSONAL', payload: { [field]: value } });
  };

  const updateSummary = (html: string, text: string) => {
    dispatch({ type: 'UPDATE_SUMMARY', payload: { html, text } });
  };

  return (
    <div className='space-y-4'>
      <ResumeSettings />

      <Card>
        <CardHeader><CardTitle>Informasi Personal</CardTitle></CardHeader>
        <CardContent className='space-y-3'>
          <div><Label>Nama Lengkap</Label><Input aria-label='Nama Lengkap' value={doc.personalInfo.fullName} onChange={(e) => updatePersonal('fullName', e.target.value)} /></div>
          <div><Label>Headline/Jabatan</Label><Input aria-label='Headline/Jabatan' value={doc.personalInfo.headline} onChange={(e) => updatePersonal('headline', e.target.value)} /></div>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
            <div><Label>Email</Label><Input aria-label='Email' value={doc.personalInfo.email} onChange={(e) => updatePersonal('email', e.target.value)} /></div>
            <div><Label>Telepon</Label><Input aria-label='Telepon' value={doc.personalInfo.phone} onChange={(e) => updatePersonal('phone', e.target.value)} /></div>
          </div>
          <div><Label>Lokasi</Label><Input aria-label='Lokasi' value={doc.personalInfo.location} onChange={(e) => updatePersonal('location', e.target.value)} /></div>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
            <div><Label>LinkedIn</Label><Input aria-label='LinkedIn' value={doc.personalInfo.linkedin} onChange={(e) => updatePersonal('linkedin', e.target.value)} /></div>
            <div><Label>GitHub</Label><Input aria-label='GitHub' value={doc.personalInfo.github} onChange={(e) => updatePersonal('github', e.target.value)} /></div>
            <div><Label>Website</Label><Input aria-label='Website' value={doc.personalInfo.website} onChange={(e) => updatePersonal('website', e.target.value)} /></div>
          </div>
        </CardContent>
      </Card>

      <PhotoUpload />

      <Card>
        <CardHeader><CardTitle>Ringkasan Profesional</CardTitle></CardHeader>
        <CardContent>
          <TiptapWrapper content={doc.summary.html} onChange={updateSummary} label='Ringkasan Profesional' />
        </CardContent>
      </Card>

      <FormSections />
    </div>
  );
}
