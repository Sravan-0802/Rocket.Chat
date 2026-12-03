import { Box } from '@rocket.chat/fuselage';
import type { ReactNode } from 'react';

export type DeviceUserProps = {
	/** The user's avatar. */
	avatar: ReactNode;
	/** The user's status bullet. */
	status: ReactNode;
	/** The name and the username after it, as `Text`. */
	children: ReactNode;
};

/**
 * Who a device belongs to: their avatar, status and name, in a row.
 */
const DeviceUser = ({ avatar, status, children }: DeviceUserProps) => (
	<Box display='flex' alignItems='center' gap='x8' withTruncatedText>
		{avatar}
		{status}
		{children}
	</Box>
);

export default DeviceUser;
