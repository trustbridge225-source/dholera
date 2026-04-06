import Plan from "../assets/devplan.png"

const Development = () => {
    return (
        <section className="max-w-sc h-full flex flex-col items-center justify-center space-y-4">
            <h1 className="text-5xl font-bold text-center mt-2">Development Plan</h1>
            <p className="text-lg text-center mt-2">Discover our range of floor plans designed to suit your needs.</p>
            <div>
                <img src={Plan} alt="plots" className="w-full h-full object-cover" />
            </div>
        </section>
    )
}

export default Development