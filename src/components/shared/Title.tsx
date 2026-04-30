import '../../styles/shared.scss'

type Props = {
    text: string
}

const Title = ({text}: Props) => {
    return (
        <div className='title'>
            {text}
        </div>
    );
};

export default Title;