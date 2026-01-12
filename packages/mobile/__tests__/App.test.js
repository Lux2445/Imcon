/**
 * @format
 */
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
//@ts-ignore
test('renders correctly', async () => {
    await ReactTestRenderer.act(() => {
        ReactTestRenderer.create(React.createElement(App, null));
    });
});
