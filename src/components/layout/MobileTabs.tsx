'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ResumePreview from '@/components/preview/ResumePreview';
import ResumeForm from '@/components/form/ResumeForm';

export default function MobileTabs() {
  return (
    <div className='lg:hidden' data-app-ui='true'>
      <Tabs defaultValue='form' className='w-full'>
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger value='form'>Form</TabsTrigger>
          <TabsTrigger value='preview'>Preview</TabsTrigger>
        </TabsList>
        <TabsContent value='form'>
          <ResumeForm />
        </TabsContent>
        <TabsContent value='preview'>
          <div className='overflow-x-auto'>
            <div style={{ transform: 'scale(1)', transformOrigin: 'top left' }}>
              <ResumePreview id='resume-preview-mobile' />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
