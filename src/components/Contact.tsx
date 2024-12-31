import { FaGithub, FaInstagram } from "react-icons/fa"
import { FaX, FaYoutube } from "react-icons/fa6"


  const links = [
    {
      href: "https://twitter.com//ahmed-sakih",
      label: 'X-twitter',
      icon: <FaX />,
      
    },
    {
      href: "https://twitter.com//ahmed-sakih",
      label: "Youtuber",
      icon: <FaYoutube className="text-red-600" />
    },
    {
      href: "https://github.com//ahmed-sakih",
      label: "Github",
      icon: <FaGithub className="text-gray-900" />
    },
    {
      href: "https://instagram.com//ahmed-sakih",
      label: "Instagram",
      icon: <FaInstagram className="text-pink-700" />
    }
  ]

const Contact = () => {
  return (
    <div>
      <section className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Contact Me</h2>

        <div className="flex items-center ">
          {
            links.map((link)=>(
              <a href={link.href} key={link.label} target="_blank" rel="noopener noreferrer" 
              className="flex items-center space-x-2 text-gray-900 hover:text-gray-600 mr-[2rem]">
                {link.icon}
                <span className="text-lg ">{link.label}</span> </a>
            ))
          }
        </div>
      </section>
    </div>
  )
}

export default Contact