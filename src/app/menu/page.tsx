import React from 'react'

const page = () => {
  return (
    <div>
  
      <figure className="md:flex bg-purple-300 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/fakhra.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white">
        “AI Automation developer passionate about crafting intelligent solutions that make life easier with expertise in Next.js,Tailwind CSS, and Typescript,I build innovative projects that bled tech with creativity.you can find me exploring new destinations, reading about AI advancements or sipping coffee.Lets connect and create something new..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="font-bold dark:text-white">
        Fakhra Sultan
      </div>
      <div className="text-white dark:text-white">
        AI developer,PAIB Tech Open AI
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
