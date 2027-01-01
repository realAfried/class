import { useState } from "react";
import type { QuestionProps } from "./App";
import Button from "./Button";

export default function Question(prop: QuestionProps) {
    const { question: { question, answers, /*index */}, onAnswer } = prop
    const [selected, setSelected] = useState<string>('')
    const [submited, setSubmited] = useState<boolean>()
    function handleSubmit() {
        if (selected === '') return;
        setSubmited(true)
        const answer = Number(selected) //=== answers[index];
        onAnswer(answer)
    }
    return (
        <>
            <h2>{question}?</h2>
            <div>
                <ul>
                    {answers.map(a => <li key={a}>
                        <label>
                            <input type="radio" value={a} name={question} checked={Number(selected) === a}
                                disabled={submited}
                                onChange={(e) => setSelected(e.target.value)} />{a}
                        </label>
                    </li>)}
                </ul>
            </div>
            {!submited && <Button name="Submit" onClick={handleSubmit} />}

            {/* {submited && (Number(selected) === answers[index] ? <div>You are correct</div> : <div>You are wrong</div>)} */}

        </>
    )
}
