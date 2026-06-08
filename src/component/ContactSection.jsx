import { motion } from "motion/react"
import { EnvelopeSimpleIcon, FileTextIcon, GithubLogoIcon, PhoneIcon } from "@phosphor-icons/react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-400">
            Open to internship opportunities and exciting projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.a
            href="mailto:kunjamin09@example.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 p-6 hover:border-[#8B5CF6]/50 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 group-hover:bg-[#8B5CF6]/20 transition-colors">
                <EnvelopeSimpleIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />
              </div>

              <div className="flex-1">
                <div className="font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">
                  Email
                </div>
                <div className="text-sm text-gray-400">
                  kunjamin09@example.com
                </div>
              </div>
            </div>
          </motion.a>
            
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 p-6 hover:border-[#8B5CF6]/50 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 group-hover:bg-[#8B5CF6]/20 transition-colors">
                <PhoneIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />
              </div>

              <div className="flex-1">
                <div className="font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">
                  Phone
                </div>
                <div className="text-sm text-gray-400">
                  +919313580957
                </div>
              </div>
            </div>
          </motion.a>

          <motion.a
            href="https://github.com/Kunjamin-1"
            target="_blank"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 p-6 hover:border-[#8B5CF6]/50 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 group-hover:bg-[#8B5CF6]/20 transition-colors">
                <GithubLogoIcon className="w-6 h-6 text-[#8B5CF6]" />
              </div>

              <div className="flex-1">
                <div className="font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">
                  GitHub
                </div>
                <div className="text-sm text-gray-400">
                  Check out my code
                </div>
              </div>
            </div>
          </motion.a>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            href="../assets/Kunj-Amin-internship.pdf" download={"Kunj-Amin-internship.pdf"}
            className="group relative rounded-2xl bg-linear-to-br from-[#111827]/80 to-[#1F2937]/80 backdrop-blur-lg border border-white/10 p-6 hover:border-[#8B5CF6]/50 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 group-hover:bg-[#8B5CF6]/20 transition-colors">
                <FileTextIcon weight="bold" className="w-6 h-6 text-[#8B5CF6]" />
              </div>

              <div  className="flex-1">
                <div className="font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">
                  Resume
                </div>
                <div className="text-sm text-gray-400">
                  Download my resume
                </div>
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection