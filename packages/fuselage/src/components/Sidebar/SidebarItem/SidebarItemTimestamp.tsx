import { useMemo } from 'react';

import { cx } from '../../../helpers/composeClassNames';
import { ItemMeta } from '../../Item';
import { ItemContext, useItemContext } from '../../Item/ItemContext';
import type { ItemPartAttributes } from '../../Item/types';

/**
 * The time of a room's last message. It keeps its own color in a highlighted row, so only the title, icon and
 * description mark an unread room.
 */
export const SidebarItemTimestamp = ({ className, ...props }: ItemPartAttributes) => {
	const item = useItemContext();
	const resting = useMemo(() => ({ ...item, highlighted: false }), [item]);

	return (
		<ItemContext.Provider value={resting}>
			<ItemMeta {...props} className={cx('rcx-sidebar-item__timestamp', className)} />
		</ItemContext.Provider>
	);
};
