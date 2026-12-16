import { motion } from 'framer-motion';

const skillGroups = [
    { category: 'Languages', items: ['Java', 'TypeScript', 'C++', 'Scala', 'Python'] },
    { category: 'Backend', items: ['Spring Boot', 'Kafka', 'GraphQL', 'WebSockets', 'PostgreSQL', 'Boost.Asio'] },
    { category: 'AWS', items: ['EC2', 'DynamoDB', 'S3', 'CloudFront'] },
    { category: 'Infrastructure', items: ['Docker', 'Terraform', 'CI/CD', 'Linux'] },
    { category: 'Frontend', items: ['React', 'Flutter', 'WebAssembly'] },
];

const Skills = () => (
    <section id="skills" className="md:min-h-screen bg-gray-50 flex items-center">
        <div className="section-container py-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }}
            >
                <p className="text-4xl font-bold inline border-b-4 border-red-500">Skills</p>
            </motion.div>

            <dl className="mt-12 max-w-4xl divide-y divide-gray-200 border-y border-gray-200">
                {skillGroups.map(({ category, items }, i) => (
                    <motion.div
                        key={category}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                        className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 py-5"
                    >
                        <dt className="sm:w-40 shrink-0 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                            {category}
                        </dt>
                        <dd className="flex flex-wrap gap-2">
                            {items.map((item) => (
                                <span key={item} className="px-3 py-1.5 rounded-md bg-white border border-gray-200 text-sm font-medium text-gray-800">
                                    {item}
                                </span>
                            ))}
                        </dd>
                    </motion.div>
                ))}
            </dl>
        </div>
    </section>
);

export default Skills;
