import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import useMediaQuery from '../hooks/useMediaQuery';
import contactImage from '../assets/contact-image.jpeg';

interface ContactFormFields {
    name: string;
    email: string;
    message: string;
}

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/assylzhan27@gmail.com";

const inputClassName =
    "w-full rounded-md font-semibold placeholder-gray-400 p-3 border border-gray-300 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition duration-200";

const Contact = () => {
    const isAboveSmallScreen = useMediaQuery('(min-width: 768px)');
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormFields>();

    const onSubmit = async (data: ContactFormFields): Promise<void> => {
        setStatus("sending");
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}` }),
            });
            const body = await res.json();
            if (!res.ok || String(body.success) !== "true") throw new Error("Message was not accepted");
            setStatus("sent");
            reset();
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="section-container py-24 md:py-32">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                variants={{
                    hidden: { opacity: 0, x: -50 },
                    visible: { opacity: 1, x: 0 },
                }}
                className="mb-12"
            >
                <p className="text-4xl font-bold inline border-b-4 border-red-500 text-white">Contact</p>
                <p className="mt-6 text-gray-400 max-w-md">
                    Have a role, project or question in mind? Send me a message and I'll get back to you.
                </p>
            </motion.div>

            <div className="md:flex md:justify-between gap-16">
                {isAboveSmallScreen && (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="basis-1/2 flex justify-center"
                    >
                        <img
                            className="rounded-lg w-full max-w-xs md:max-w-sm object-cover"
                            src={contactImage} alt="" />
                    </motion.div>
                )}

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    variants={{
                        hidden: { opacity: 0, y: 50 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    className="basis-1/2 mt-10 md:mt-0"
                >
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        <label htmlFor="contact-name" className="sr-only">Name</label>
                        <input
                            id="contact-name"
                            className={inputClassName}
                            type="text"
                            placeholder="NAME"
                            autoComplete="name"
                            aria-invalid={!!errors.name}
                            {...register("name", {
                                required: true,
                                maxLength: 100,
                            })}
                        />
                        {errors.name && (
                            <p className="text-red-500 mt-1" role="alert">
                                {errors.name.type === "required" && "This field is required."}
                                {errors.name.type === "maxLength" && "Max length is 100 char."}
                            </p>
                        )}

                        <label htmlFor="contact-email" className="sr-only">Email</label>
                        <input
                            id="contact-email"
                            className={`${inputClassName} mt-5`}
                            type="email"
                            placeholder="EMAIL"
                            autoComplete="email"
                            aria-invalid={!!errors.email}
                            {...register("email", {
                                required: true,
                                pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            })}
                        />
                        {errors.email && (
                            <p className="text-red-500 mt-1" role="alert">
                                {errors.email.type === "required" && "This field is required."}
                                {errors.email.type === "pattern" && "Invalid email address."}
                            </p>
                        )}

                        <label htmlFor="contact-message" className="sr-only">Message</label>
                        <textarea
                            id="contact-message"
                            className={`${inputClassName} mt-5`}
                            placeholder="MESSAGE"
                            rows={4}
                            aria-invalid={!!errors.message}
                            {...register("message", {
                                required: true,
                                maxLength: 2000,
                            })}
                        />
                        {errors.message && (
                            <p className="text-red-500 mt-1" role="alert">
                                {errors.message.type === "required" && "This field is required."}
                                {errors.message.type === "maxLength" && "Max length is 2000 char."}
                            </p>
                        )}

                        <button
                            className="px-8 py-4 bg-red-500 font-semibold rounded-lg text-white mt-5 hover:bg-red-600 active:scale-95 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                            type="submit"
                            disabled={status === "sending"}
                        >
                            {status === "sending" ? "SENDING…" : "SEND ME A MESSAGE"}
                        </button>

                        <p className="mt-4 min-h-[1.5rem]" aria-live="polite">
                            {status === "sent" && (
                                <span className="text-green-600 font-semibold">Thanks! Your message was sent.</span>
                            )}
                            {status === "error" && (
                                <span className="text-red-500 font-semibold">
                                    Something went wrong. Please try again or reach me on LinkedIn.
                                </span>
                            )}
                        </p>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
