import { useState } from 'react';
import ThemedView from '@/presentation/shared/ThemedView';
import ThemedCard from '@/presentation/shared/ThemedCard';
import ThemedSwitch from '@/presentation/shared/ThemedSwitch';

const Switches = () => {
  const [state, setState] = useState({
    isActive: true,
    isHungry: true,
    isHappy: true,
  });
  return (
    <ThemedView margin className='flex-1'>
      <ThemedCard className='mb-4'>
        <ThemedSwitch text='Activo' value={state.isActive} onValueChange={(value) => setState({ ...state, isActive: value })} className='mb-2' />
        <ThemedSwitch text='Hambriento' value={state.isHungry} onValueChange={(value) => setState({ ...state, isHungry: value })} className='mb-2' />
        <ThemedSwitch text='Feliz' value={state.isHappy} onValueChange={(value) => setState({ ...state, isHappy: value })} className='mb-2' />
      </ThemedCard>
    </ThemedView>
  );
};
export default Switches;
