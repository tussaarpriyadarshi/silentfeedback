'use client'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

import messages from "@/messages.json"

const home=()=> {
  return (
    <div>
      <main className='flex-grow flex flex-col items-center
      justify-center px-4 md:px-24 py-12'>
        <section className='text-center mb-8 mb:mb-12'>
          <h1 className=' text-3xl md:text-5xl font-bold '>Dive into Anonymous Conversations </h1>
          <p>Explore SilentFeedback -Where your  identity remains a secret. </p>
        </section>
        <Carousel
        plugins={[Autoplay({delay:2000})]}
        
        
        className="w-full max-w-xs">
      <CarouselContent>
        {
          messages.map((message,index)=> (
            <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardHeader>
                  {message.title}
                </CardHeader>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{message.content}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
          ))
        }
        
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
        </main>
        {/* Footer Section */}
      <footer className="bg-gray-800 text-white py-6 mt-12 w-full text-center">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* About Me Section */}
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold mb-2">About Me</h2>
              <p>
                Hi, I m the creator of SilentFeedback. This platform allows users to share
                thoughts anonymously and explore new perspectives without the burden of identity.
              </p>
            </div>

            {/* Contact Me Section */}
            <div>
              <h2 className="text-xl font-bold mb-2">Contact Me</h2>
              <p>
                Feel free to reach out if you have any questions, suggestions, or just want to say hi.
              </p>
              <p>Email: <a href="mailto:tusharreso333@gmail.com" className="underline">tusharreso333@gmail.com</a></p>
            </div>
          </div>
        </div>
      </footer>
        
        </div>
      
    
  )
}

export default home
