import { Button } from '@base-ui/react'
import React from 'react'
import fileImageLogo from '../../../public/file image.png'
import Image from 'next/image'
import { Book, FileText, LucideIcon, MessageSquare, PanelsTopLeft, Search, Sparkles } from 'lucide-react'

const page = () => {

  type FeatureType = {
    title: string
    icon: LucideIcon
  }

  const features: FeatureType[] = [
    { title: "AI Summaries", icon: Sparkles },
    { title: "Document ChatBot", icon: MessageSquare },
    { title: "Smart Search", icon: Search },
    { title: "Document Compression", icon: FileText },
    { title: "Recruiter Tools", icon: PanelsTopLeft },
    { title: "Knowledge Base", icon: Book },
  ]


  return (
    <main className="min-h-screen px-10 flex flex-col gap-10 items-center justify-center">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

        {/* Left Content */}
        <div className="flex flex-col gap-6">

          <span className="w-fit px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            AI Powered Document Intelligence
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Turn Your Documents Into
            <span className="text-blue-600"> Searchable Knowledge</span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Upload PDFs, get instant summaries, ask questions, search across
            documents, and extract the information you need — all powered by AI.
          </p>

          <div className="flex gap-4 mt-2">

            <Button className="rounded-lg bg-blue-600 hover:bg-blue-700 px-6 py-3 text-white font-semibold cursor-pointer">
              Get Started Free
            </Button>

            <Button className="rounded-lg bg-white hover:bg-gray-100 border border-gray-300 px-6 py-3 font-semibold cursor-pointer">
              Watch Demo
            </Button>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative">
          <Image
            src={fileImageLogo}
            alt="AI powered document intelligence"
            placeholder="blur"
            className="w-full h-auto rounded-2xl shadow-xl"
          />
        </div>

      </div>

      {/* bottom */}
      <div className='grid grid-cols-2 lg:grid-cols-6 font-bold text-lg'>
        {features.map((item, index) => {
          const Icon = item.icon

          return (
            <div key={index} className='flex flex-col items-center justify-center'>
              <Icon size={24} className="text-blue-600" />
              <h3>{item.title}</h3>
            </div>
          )
        })}
      </div>

    </main>
  )
}

export default page