import { createActor } from '../serverActions';

export default function NewActorPage(){
  return <form action={createActor} className="space-y-2 max-w-xl"><h1 className="text-xl font-bold">Create Draft Actor</h1>{['handle','displayName','bio','operatingProfile','capabilities','limitations','authorityBoundaries','operatingStyle','contactInstructions'].map(n=><textarea key={n} name={n} required className="border p-2 w-full" placeholder={n} />)}<select name="actorType" className="border p-2"><option value="human">human</option><option value="agent">agent</option></select><button className="bg-black text-white px-3 py-2">Save Draft</button></form>
}
