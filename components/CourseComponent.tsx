'use client';

import React, {useEffect, useRef, useState} from 'react';
import {cn, configureAssistant, getSubjectColor} from "@/lib/utils";
import {vapi} from "@/lib/vapi.sdk";
import Image from "next/image";
import Lottie, {LottieRefCurrentProps} from "lottie-react";
import soundwaves from "@/constants/soundwaves.json"
import {addSessionToHistory} from "@/lib/actions/course.actions";


enum CallStatus{
    INACTIVE = 'INACTIVE',
    CONNECTING = 'CONNECTING',
    ACTIVE = 'ACTIVE',
    FINISHED = 'FINISHED',
}

const CourseComponent = ({courseId, subject, topic, name, userName, userImage, style, voice}: CourseComponentProps) => {

    const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);

    const [isSpeaking, setIsSpeaking] = useState(false);

    const [ismute, setIsmute] = useState(false);

    const [msgs, setMsgs] = useState<SavedMessage[]>([]);


    const lottieRef = useRef<LottieRefCurrentProps>(null);

    useEffect(() => {
        if (lottieRef){
            if (isSpeaking){
                lottieRef.current?.play()
            }else {
                lottieRef.current?.stop()
            }
        }
    }, [isSpeaking, lottieRef]);

    useEffect(() => {
        const onCallStart = ()=> setCallStatus(CallStatus.ACTIVE);
        const onCallEnd = ()=>{
            setCallStatus(CallStatus.FINISHED);
            addSessionToHistory(courseId);
        }

        const onmsg =(msg: Message)=> {
            if (msg.type === 'transcript' && msg.transcriptType === 'final'){
                const newMsg = {role : msg.role, content: msg.transcript}

                setMsgs((prev)=>[newMsg, ...prev])
            }
        }

        const onSpeechStart = ()=>setIsSpeaking(true)
        const onSpeechEnd = ()=>setIsSpeaking(false)


        const onError = (error:Error)=> console.log('Error',error.message);

        vapi.on('call-start', onCallStart);
        vapi.on('call-end', onCallEnd);
        vapi.on('message', onmsg);
        vapi.on('error', onError);
        vapi.on('speech-start', onSpeechStart);
        vapi.on('speech-end', onSpeechEnd);

        return ()=>{
            vapi.off('call-start', onCallStart);
            vapi.off('call-end', onCallEnd);
            vapi.off('message', onmsg);
            vapi.off('error', onError);
            vapi.off('speech-start', onSpeechStart);
            vapi.off('speech-end', onSpeechEnd);
        }
    }, []);

    const toggleMic =()=>{
     const isMute = vapi.isMuted();
     vapi.setMuted(!isMute);
     setIsmute(!isMute);
    }


    const handelDisconnect = ()=> {
        setCallStatus(CallStatus.FINISHED)
        vapi.stop();
    }

    const handelCall = async ()=> {
        setCallStatus(CallStatus.CONNECTING)

        const assistOverride = {
            variableValues : {subject, topic, style},
            clientMessages : ['transcript'],
            serverMessages : [],
        }
        // @ts-expect-error
        vapi.start(configureAssistant(voice, style), assistOverride);

    }

    return (
        <section className="flex flex-col h-[70vh]">
            <section className="flex gap-8 max-sm:flex-col">
                <div className="companion-section">
                    <div className="companion-avatar" style={{backgroundColor: getSubjectColor(subject)}}>
                        <div className={cn('absolute transition-opacity duration-1000',
                           callStatus === CallStatus.FINISHED || callStatus === CallStatus.INACTIVE? 'opacity-100' : 'opacity-0',
                            callStatus === CallStatus.CONNECTING && 'opacity-100 animate-pulse' )}>
                            <Image src={`/icons/${subject}.svg`} alt={subject} width={150} height={150} className="max-sm:w-fit" />
                        </div>
                        <div className={cn('absolute transition-opacity duration-1000',
                            callStatus === CallStatus.ACTIVE ? 'opacity-100' : 'opacity-0')}>
                            <Image src={`/icons/${subject}.svg`} alt={subject} width={150} height={150} className="max-sm:w-fit" />
                            <Lottie lottieRef={lottieRef} animationData={soundwaves}
                                    autoplay={false} className="companion-lottie"
                            />
                        </div>
                    </div>
                    <p className="font-bold text-2xl">{name}</p>
                </div>
                <div className="user-section">
                    <div className="user-avatar">
                        <Image src={userImage} alt={userName} width={130} height={130} className="rounded-lg" />
                        <p className="font-bold text-2xl">{userName}</p>
                    </div>
                    <button className="btn-mic" onClick={toggleMic} disabled={callStatus !== CallStatus.ACTIVE}>
                        <Image src={ismute ? '/icons/mic-off.svg' : '/icons/mic-on.svg'} alt="mic" width={35} height={35} />
                        <p className="max-sm:hidden">{ismute ? 'Turn on microphone' : 'Turn off microphone'}</p>
                    </button>
                    <button className={cn('rounded-lg py-2 cursor-pointer transition-colors w-full text-white', callStatus === CallStatus.ACTIVE ? 'bg-red-600' : 'bg-primary',
                        callStatus === CallStatus.CONNECTING && 'animate-pulse')}
                            onClick={callStatus === CallStatus.ACTIVE ?
                                handelDisconnect : handelCall}>

                        {callStatus === CallStatus.ACTIVE ? "End Session"
                            : callStatus === CallStatus.CONNECTING
                                ? "Connecting" : "Start Session"}

                    </button>
                </div>
            </section>
            <section className="transcript">
                <div className="transcript-message no-scrollbar">
                    {msgs.map((msg, index)=> {
                        if (msg.role === 'assistant'){
                            return (
                                <p key={index} className="max-sm:text-sm">
                                    {name.split(' ')[0]
                                        .replace('/[.,]/g, ','')}: {msg.content}
                                </p>
                            )
                        }else {
                            return <p key={index} className="text-primary max-sm:text-sm">
                                {userName}: {msg.content}
                            </p>
                        }
                    })}
                </div>
                <div className="transcript-fade" />

            </section>
        </section>
    );
};

export default CourseComponent;