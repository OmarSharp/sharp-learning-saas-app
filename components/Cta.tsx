import Image from "next/image";
import Link from "next/link";

const Cta = () => {
    return (
        <section className="cta-section">
            <div className="cta-badge">Start Your Path To Learning. </div>
            <h2 className="text-3xl font-bold">
                Create your Owne Learning Course
            </h2>
            <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry
            </p>
            <Image src="images/cta.svg" alt="cta" width={360} height={230} />
            <button className="btn-primary">
                <Image src="/icons/plus.svg" alt="plus" width={10} height={10} />
                <Link href="/companins/new">
                    <p>Create a new Course</p>
                </Link>

            </button>

        </section>
    );
};

export default Cta;