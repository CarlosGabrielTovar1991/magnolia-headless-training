import { EditableArea } from '@magnolia/react-editor';
import PropTypes from 'prop-types';
import Footer from '../fragments/Footer';

const Basic = ({ title, main, footer }) => {
  return (
    <div className="flex flex-col justify-between min-h-[calc(100vh-5rem)]">
      {title &&
        <header className="hidden">
          <h1 className="sr-only">{title}</h1>
        </header>
      }

      {main && <EditableArea content={main} />}
      {footer && <EditableArea content={footer} customView={Footer} />}
    </div>
  );
};

Basic.propTypes = {
  title: PropTypes.string,
  main: PropTypes.object,
  footer: PropTypes.object,
};

export default Basic;
