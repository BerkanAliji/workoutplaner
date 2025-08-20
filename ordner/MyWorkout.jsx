import MyWorkoutAction from "./MyWorkoutAction.jsx";
import {useState} from "react";

export default function MyWorkouts() {
    const [workoutpoints, setWorkoutpoints] = useState(0);
    return (
        <div>
            <h2>Workouts Counter</h2>
            <div>
                <MyWorkoutAction
                    name="Lunges 1 "
                    value={workoutpoints}
                    step={1}
                    callback={setWorkoutpoints}/>
            </div>
            <div>
                <MyWorkoutAction
                    name="Pushups 2 "
                    value={workoutpoints}
                    step={2}
                    callback={setWorkoutpoints}/>
            </div>
            <div>
                <MyWorkoutAction
                    name="Squats 3 "
                    value={workoutpoints}
                    step={3}
                    callback={setWorkoutpoints}/>
            </div>
            <div>
                <MyWorkoutAction
                name="Pull Ups 4"
                value={workoutpoints}
                step={4}
                callback={setWorkoutpoints}/>

            </div>
            <p>Workout points: {workoutpoints}</p>
        </div>
    )
}