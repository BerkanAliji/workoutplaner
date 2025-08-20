export default function MyWorkoutAction({name, value, step, callback}) {
    function onClick() {
        value = value + step;
        //callback for dataflow to parent
        callback(value)
    }

    return (
        <>
            <label>{name}
                <button onClick={onClick}>up</button>
            </label>
        </>
    )
}