'use client';

import ResumePreview from '@/components/preview/ResumePreview';
import HeaderActions from '@/components/shared/HeaderActions';
import ExportPdfButton from '@/components/shared/ExportPdfButton';
import SaveStatus from '@/components/shared/SaveStatus';
import ResumeForm from '@/components/form/ResumeForm';
import MobileTabs from '@/components/layout/MobileTabs';

export default function AppShell() {
  return (
    <main className='app-shell min-h-screen bg-[#272822]'>
      <header className='app-header border-b border-[#75715e] bg-[#3e3d32] sticky top-0 z-10 text-[#f8f8f2]' data-app-ui='true'>
        <div className='max-w-7xl mx-auto px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between gap-2'>
          <h1 className='text-base sm:text-lg font-semibold truncate'>Resume Maker</h1>
          <div className='flex items-center gap-1 sm:gap-2 shrink-0'>
            <SaveStatus />
            <ExportPdfButton />
            <HeaderActions />
          </div>
        </div>
      </header>
      <div className='max-w-7xl mx-auto p-4'>
        <MobileTabs />
        <div className='hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-4'>
          <section className='form-panel' data-app-ui='true'>
            <ResumeForm />
          </section>

          <section className='preview-panel'>
            <ResumePreview />
          </section>
        </div>
      </div>
      <div className='print-only' aria-hidden='true'>
        <ResumePreview id='resume-preview-print' />
      </div>
    </main>
  );
}
