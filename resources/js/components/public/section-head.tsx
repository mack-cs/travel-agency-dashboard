export default function SectionHead({title, description}: {title?:string, description?:string}) {
    return (
        <div className="head flex flex-col gap-2 lg:gap-3.5">
            <h2 className="text-dark text-3xl font-bold lg:text-4xl">{title}</h2>
            <p className="text-lg font-normal text-gray-100">{description}</p>
        </div>
    );
}
