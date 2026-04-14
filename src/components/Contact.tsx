import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Get in Touch</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Have a project in mind or want to learn more about our training? 
            Our team of engineers is ready to help you innovate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center"
          >
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-sky-500 w-fit mx-auto mb-6">
              <Mail className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-xl mb-2">Email Us</h4>
            <p className="text-slate-500">info@addispcb.com</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center"
          >
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-sky-500 w-fit mx-auto mb-6">
              <Phone className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-xl mb-2">Call Us</h4>
            <p className="text-slate-500">+251928104489</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center"
          >
            <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-sky-500 w-fit mx-auto mb-6">
              <MapPin className="h-8 w-8" />
            </div>
            <h4 className="font-bold text-xl mb-2">Visit Us</h4>
            <p className="text-slate-500">Ayer Tena</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;