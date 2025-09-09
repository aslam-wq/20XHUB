import React from 'react'
import { communityLinks, platformLinks, resourcesLinks } from '../constants'


const Footer = () => {
    
return (
    <div className='mt 20 border-t py-10 border-neutral-700 my-10 lg:w-4/5 sm:w-1/2 mx-auto text-center'>
            <div className='grid grid-cols-2 lg:grid-cols-3 gap-10'>
                    <div>
                            <h3 className='text-md font-semibold mb-4'>Resources</h3>
                            <ul className='space-y-2'>
                                    {resourcesLinks.map((link, index) => (
                                            <li key={index}>
                                                    <a className='text-neutral-500 hover:text-white' 
                                                    href={link.href}>{link.text}</a>
                                            </li>
                                    ))}
                            </ul>
                    </div>
                    <div>
                            <h3 className='text-md font-semibold mb-4'>Platform</h3>
                            <ul className='space-y-2'>
                                    {platformLinks.map((link, index) => (
                                            <li key={index}>
                                                    <a className='text-neutral-500 hover:text-white' 
                                                    href={link.href}>{link.text}</a>
                                            </li>
                                    ))}
                            </ul>
                    </div>
                    <div> 
                            <h3 className='text-md font-semibold mb-4'>Community</h3>
                            <ul className='space-y-2'>
                                    {communityLinks.map((link, index) => (
                                            <li key={index}>
                                                    <a className='text-neutral-500 hover:text-white' 
                                                    href={link.href}>{link.text}</a>
                                            </li>
                                    ))}
                            </ul>
                    </div>
                    

            </div>
    </div>
)
}

export default Footer




